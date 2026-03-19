import { Toaster } from "@/components/ui/sonner";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type {
  MaterialParameters,
  PredictionResults,
  Project,
} from "./backend.d";
import { AIModelInsightsCard } from "./components/AIModelInsightsCard";
import { DegradationChart } from "./components/DegradationChart";
import {
  DEFAULT_FORM,
  MaterialParametersForm,
} from "./components/MaterialParametersForm";
import type { FormState } from "./components/MaterialParametersForm";
import { MechanicalPropertiesChart } from "./components/MechanicalPropertiesChart";
import { MolecularBackground } from "./components/MolecularBackground";
import { PredictionResultsCard } from "./components/PredictionResultsCard";
import { SavedProjectsCard } from "./components/SavedProjectsCard";
import { Sidebar } from "./components/Sidebar";
import { SystemStatusCard } from "./components/SystemStatusCard";
import { TopNav } from "./components/TopNav";
import { useCreateProject, useListProjects } from "./hooks/useQueries";
import {
  computePredictions,
  generateDegradationTimeSeries,
  generateMechanicalComparison,
} from "./utils/predictionModel";

const FOOTER_LINKS = [
  "About",
  "Methodology",
  "Publications",
  "Support",
  "Privacy Policy",
];

function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  return (
    <footer className="mt-8 border-t border-border py-5 px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
      <nav className="flex flex-wrap gap-4 justify-center md:justify-start">
        {FOOTER_LINKS.map((link) => (
          <span
            key={link}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            {link}
          </span>
        ))}
      </nav>
      <p>
        © {year}. Built with ♥ using{" "}
        <a
          href={utmLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}

export default function App() {
  const [results, setResults] = useState<PredictionResults | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [computationProgress, setComputationProgress] = useState(66);
  const [formInitialValues, setFormInitialValues] = useState<
    FormState | undefined
  >(undefined);

  const { data: projects = [], isLoading: projectsLoading } = useListProjects();
  const { mutate: createProject, isPending: isSaving } = useCreateProject();

  const degradationData = results
    ? generateDegradationTimeSeries(results.degradationRate)
    : generateDegradationTimeSeries(2.5);

  const mechanicalData = results
    ? generateMechanicalComparison(
        results.youngsModulus,
        results.tensileStrength,
      )
    : generateMechanicalComparison(1.2, 28);

  const handlePredict = useCallback((params: MaterialParameters) => {
    setIsPredicting(true);
    setComputationProgress(30);
    setTimeout(() => {
      setComputationProgress(70);
      setTimeout(() => {
        const predicted = computePredictions(params);
        setResults(predicted);
        setComputationProgress(100);
        setIsPredicting(false);
        toast.success("Prediction complete!");
      }, 600);
    }, 400);
  }, []);

  const handleSave = useCallback(
    (params: MaterialParameters, projectName: string) => {
      if (!results) {
        toast.error("Run a prediction first before saving.");
        return;
      }
      createProject(
        {
          name: projectName,
          materialParameters: params,
          predictionResults: results,
        },
        {
          onSuccess: () => toast.success(`Project "${projectName}" saved!`),
          onError: () => toast.error("Failed to save project. Please sign in."),
        },
      );
    },
    [results, createProject],
  );

  const handleLoadProject = useCallback((project: Project) => {
    const p = project.materialParameters;
    setFormInitialValues({
      compositeType: p.compositeType,
      baseMatrix: p.baseMatrix,
      matrixPercentage: p.matrixPercentage,
      reinforcementType: p.reinforcementType,
      fiberVolumeFraction: p.fiberVolumeFraction,
      hasCrosslinking: p.hasCrosslinking,
      temperature: p.temperature,
      ph: p.ph,
      uploadedFileName: "",
    });
    setResults(project.predictionResults);
    toast.success(`Loaded project: ${project.name}`);
  }, []);

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 ml-14">
        <TopNav />
        <main className="flex-1 pt-14">
          <div className="px-6 py-6">
            {/* Hero row */}
            <div className="relative mb-6 overflow-hidden">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight"
                >
                  Research Dashboard
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="text-sm text-muted-foreground mt-1"
                >
                  AI-Enabled Prediction · Natural Biomaterial Composites ·{" "}
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </motion.p>
              </div>
              <MolecularBackground className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-36 text-primary pointer-events-none" />
            </div>

            {/* 3-column grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_260px] gap-5 items-start">
              {/* Left: Form */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="lg:sticky lg:top-20"
              >
                <MaterialParametersForm
                  key={JSON.stringify(formInitialValues)}
                  initialValues={formInitialValues ?? DEFAULT_FORM}
                  onPredict={handlePredict}
                  onSave={handleSave}
                  isSaving={isSaving}
                  isPredicting={isPredicting}
                />
              </motion.div>

              {/* Center: Results + Charts */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="flex flex-col gap-5"
              >
                <PredictionResultsCard
                  results={results}
                  isLoading={isPredicting}
                />
                <DegradationChart data={degradationData} />
                <MechanicalPropertiesChart data={mechanicalData} />
              </motion.div>

              {/* Right: Insights + Projects + Status */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="flex flex-col gap-5"
              >
                <AIModelInsightsCard results={results} />
                <SavedProjectsCard
                  projects={projects}
                  isLoading={projectsLoading}
                  onLoadProject={handleLoadProject}
                />
                <SystemStatusCard
                  accuracy={94.3}
                  computationProgress={computationProgress}
                />
              </motion.div>
            </div>
          </div>
          <Footer />
        </main>
      </div>
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
