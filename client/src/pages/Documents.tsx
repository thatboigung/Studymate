import { useState, useCallback } from "react";
import { useMockData } from "@/hooks/use-mock-data";
import { Card } from "@/components/ui/card";
import { FileText, UploadCloud, X, Loader2, Sparkles } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Documents() {
  const { documents, addDocument } = useMockData();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setIsUploading(true);
      setUploadedFile(acceptedFiles[0]);
      try {
        await addDocument(acceptedFiles[0]);
      } finally {
        setIsUploading(false);
        setUploadedFile(null);
      }
    }
  }, [addDocument]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Document Library</h1>
        <p className="text-muted-foreground mt-2">Upload and manage your study materials. AI summaries are auto-generated.</p>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-10 transition-all duration-300 cursor-pointer overflow-hidden",
          isDragActive 
            ? "border-primary bg-primary/5 scale-[1.01]" 
            : "border-border hover:border-primary/50 hover:bg-muted/30"
        )}
      >
        <input {...getInputProps()} />
        
        {isUploading ? (
          <div className="flex flex-col items-center justify-center text-center py-8">
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
              <Loader2 className="w-12 h-12 text-primary animate-spin relative z-10" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Uploading {uploadedFile?.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">Generating AI summary...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-4">
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-primary">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Drop files here or click to upload</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm">
              Support for PDF, DOCX, and TXT files. Max file size 10MB.
            </p>
          </div>
        )}
      </div>

      {/* Document List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground px-1">Your Documents</h2>
        
        <div className="grid gap-4">
          <AnimatePresence>
            {documents.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                layout
              >
                <Card className="p-0 overflow-hidden border-border/60 hover:border-primary/30 transition-colors group">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 flex-1 flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-50 flex-shrink-0 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-lg text-foreground truncate pr-4">{doc.title}</h3>
                          <span className="text-xs font-medium px-2 py-1 rounded-md bg-secondary text-secondary-foreground whitespace-nowrap">
                            {doc.type}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground mb-4 flex items-center gap-2">
                          <span>{format(new Date(doc.uploadDate), "MMM d, yyyy")}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                        </div>
                        
                        {/* Summary Section */}
                        <div className="bg-muted/50 rounded-lg p-3 text-sm text-muted-foreground border border-border/50">
                          <div className="flex items-center gap-2 mb-1 text-primary text-xs font-semibold uppercase tracking-wider">
                            <Sparkles className="w-3 h-3" />
                            AI Summary
                          </div>
                          <p className="line-clamp-2">{doc.summary}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
