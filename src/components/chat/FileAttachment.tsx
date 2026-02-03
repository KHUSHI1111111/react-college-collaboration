import React from 'react';
import { FileText, Image, Download, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
interface FileAttachmentProps {
  file: {
    name: string;
    size: string;
    type: 'image' | 'document' | 'other';
    url?: string;
    progress?: number;
  };
  onRemove?: () => void;
  onDownload?: () => void;
}
export function FileAttachment({
  file,
  onRemove,
  onDownload
}: FileAttachmentProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 max-w-xs">
      <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
        {file.type === 'image' ?
        <Image className="h-5 w-5 text-purple-500" /> :

        <FileText className="h-5 w-5 text-blue-500" />
        }
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">
          {file.name}
        </p>
        <p className="text-xs text-slate-500">{file.size}</p>

        {file.progress !== undefined && file.progress < 100 &&
        <div className="mt-1">
            <ProgressBar
            value={file.progress}
            className="h-1"
            showValue={false} />

          </div>
        }
      </div>

      <div className="flex gap-1">
        {onDownload &&
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-primary-600"
          onClick={onDownload}>

            <Download className="h-4 w-4" />
          </Button>
        }
        {onRemove &&
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-red-500"
          onClick={onRemove}>

            <X className="h-4 w-4" />
          </Button>
        }
      </div>
    </div>);

}