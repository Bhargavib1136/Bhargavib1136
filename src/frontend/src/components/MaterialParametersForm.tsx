import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Loader2, Play, Save, Upload } from "lucide-react";
import { useRef, useState } from "react";
import type { MaterialParameters } from "../backend.d";

const COMPOSITE_TYPES = [
  "Bone Scaffold",
  "Cartilage Graft",
  "Dental Composite",
  "Skin Patch",
  "Tendon Repair",
  "Vascular Graft",
];
const BASE_MATRICES = [
  "Collagen",
  "Chitosan",
  "Gelatin",
  "Alginate",
  "PLGA",
  "PCL",
  "PLA",
];
const REINFORCEMENTS = [
  "Hydroxyapatite",
  "Carbon Nanotubes",
  "Cellulose Nanofibers",
  "Bioactive Glass",
  "Silk Fibers",
  "Graphene Oxide",
];

export interface FormState {
  compositeType: string;
  baseMatrix: string;
  matrixPercentage: number;
  reinforcementType: string;
  fiberVolumeFraction: number;
  hasCrosslinking: boolean;
  temperature: number;
  ph: number;
  uploadedFileName: string;
}

interface Props {
  initialValues?: FormState;
  onPredict: (params: MaterialParameters) => void;
  onSave: (params: MaterialParameters, projectName: string) => void;
  isSaving?: boolean;
  isPredicting?: boolean;
}

export const DEFAULT_FORM: FormState = {
  compositeType: "Bone Scaffold",
  baseMatrix: "Collagen",
  matrixPercentage: 65,
  reinforcementType: "Hydroxyapatite",
  fiberVolumeFraction: 35,
  hasCrosslinking: true,
  temperature: 37,
  ph: 7.4,
  uploadedFileName: "",
};

export function MaterialParametersForm({
  initialValues,
  onPredict,
  onSave,
  isSaving,
  isPredicting,
}: Props) {
  const [form, setForm] = useState<FormState>(initialValues ?? DEFAULT_FORM);
  const [projectName, setProjectName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toParams = (): MaterialParameters => ({
    compositeType: form.compositeType,
    baseMatrix: form.baseMatrix,
    matrixPercentage: form.matrixPercentage,
    reinforcementType: form.reinforcementType,
    fiberVolumeFraction: form.fiberVolumeFraction,
    hasCrosslinking: form.hasCrosslinking,
    temperature: form.temperature,
    ph: form.ph,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) set("uploadedFileName", file.name);
  };

  return (
    <Card className="border border-border shadow-card h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-[15px] font-semibold">
          Material Parameters Input
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-3 pb-4">
        {/* Composite Type */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">
            Composite Type
          </Label>
          <Select
            value={form.compositeType}
            onValueChange={(v) => set("compositeType", v)}
          >
            <SelectTrigger
              data-ocid="form.composite_type.select"
              className="h-9 text-sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {COMPOSITE_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Base Matrix + % */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Base Matrix</Label>
          <div className="flex gap-2">
            <div className="flex-1">
              <Select
                value={form.baseMatrix}
                onValueChange={(v) => set("baseMatrix", v)}
              >
                <SelectTrigger
                  data-ocid="form.base_matrix.select"
                  className="h-9 text-sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BASE_MATRICES.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Input
                data-ocid="form.matrix_percentage.input"
                type="number"
                min={10}
                max={90}
                value={form.matrixPercentage}
                onChange={(e) =>
                  set("matrixPercentage", Number(e.target.value))
                }
                className="h-9 w-16 text-sm text-center"
              />
              <span className="text-xs text-muted-foreground">%</span>
            </div>
          </div>
        </div>

        {/* Reinforcement + % */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Reinforcement</Label>
          <div className="flex gap-2">
            <div className="flex-1">
              <Select
                value={form.reinforcementType}
                onValueChange={(v) => set("reinforcementType", v)}
              >
                <SelectTrigger
                  data-ocid="form.reinforcement.select"
                  className="h-9 text-sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REINFORCEMENTS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Input
                data-ocid="form.fiber_fraction.input"
                type="number"
                min={5}
                max={60}
                value={form.fiberVolumeFraction}
                onChange={(e) =>
                  set("fiberVolumeFraction", Number(e.target.value))
                }
                className="h-9 w-16 text-sm text-center"
              />
              <span className="text-xs text-muted-foreground">%</span>
            </div>
          </div>
        </div>

        {/* Crosslinking */}
        <div className="flex items-center justify-between py-1">
          <Label
            className="text-xs text-muted-foreground cursor-pointer"
            htmlFor="crosslinking"
          >
            Crosslinking
          </Label>
          <Switch
            id="crosslinking"
            data-ocid="form.crosslinking.switch"
            checked={form.hasCrosslinking}
            onCheckedChange={(v) => set("hasCrosslinking", v)}
          />
        </div>

        {/* Temperature + pH side by side */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              Temperature (°C)
            </Label>
            <Input
              data-ocid="form.temperature.input"
              type="number"
              min={20}
              max={80}
              step={0.5}
              value={form.temperature}
              onChange={(e) => set("temperature", Number(e.target.value))}
              className="h-9 text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">pH</Label>
            <Input
              data-ocid="form.ph.input"
              type="number"
              min={4}
              max={10}
              step={0.1}
              value={form.ph}
              onChange={(e) => set("ph", Number(e.target.value))}
              className="h-9 text-sm"
            />
          </div>
        </div>

        {/* File Upload */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Upload Data</Label>
          <div className="flex items-center gap-2">
            <Button
              data-ocid="form.upload_button"
              type="button"
              variant="outline"
              size="sm"
              className="h-9 text-xs gap-1.5 flex-1"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-3.5 h-3.5" />
              {form.uploadedFileName
                ? `${form.uploadedFileName.slice(0, 16)}…`
                : "Upload CSV/JSON"}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Project name for save */}
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Project Name</Label>
          <Input
            data-ocid="form.project_name.input"
            placeholder="e.g., Bone Scaffold A"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="h-9 text-sm"
          />
        </div>

        <div className="flex-1" />

        {/* CTA Buttons */}
        <div className="flex flex-col gap-2 pt-1">
          <Button
            data-ocid="form.run_prediction.primary_button"
            className="h-10 text-sm font-semibold w-full gap-2"
            style={{ background: "oklch(0.588 0.103 175)", color: "white" }}
            onClick={() => onPredict(toParams())}
            disabled={isPredicting}
          >
            {isPredicting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            Run AI Prediction
          </Button>
          <Button
            data-ocid="form.save_project.secondary_button"
            variant="outline"
            className="h-9 text-sm w-full gap-2"
            onClick={() =>
              onSave(
                toParams(),
                projectName ||
                  `${form.compositeType} ${new Date().toLocaleDateString()}`,
              )
            }
            disabled={isSaving}
          >
            {isSaving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Save Project
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
