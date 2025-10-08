import { Component } from '@angular/core';
import { Uploadbtn, UploadConfig, UploadResult } from '../uploadbtn/uploadbtn';

@Component({
  selector: 'app-uploadbtnpage',
  imports: [Uploadbtn],
  templateUrl: './uploadbtnpage.html',
  styleUrl: './uploadbtnpage.scss'
})
export class Uploadbtnpage {
 basicConfig: UploadConfig = {
    accept: '.svg, .png, .jpg, .jpeg',
    maxSize: 10,
    label: 'Upload File',
    helperText: 'SVG, PNG, JPEG (max. 10 MB)'
  };

  customConfig: UploadConfig = {
    accept: '.png, .jpg',
    maxSize: 5,
    label: 'School Logo',
    helperText: 'PNG, JPEG (max. 5 MB)'
  };

  pdfConfig: UploadConfig = {
    accept: '.pdf',
    maxSize: 20,
    label: 'Upload Document',
    helperText: 'PDF (max. 20 MB)'
  };

  // Example: Pre-existing file
  existingFile: File | null = null;
  existingPreview: string = 'https://example.com/school-logo.png';

  // File storage
  uploadedFiles: { [key: string]: UploadResult } = {};

  onFileChange(result: UploadResult, uploadId: string) {
    if (result.error) {
      console.error(`Upload ${uploadId} error:`, result.error);
    } else if (result.file) {
      console.log(`Upload ${uploadId} success:`, result.file.name);
      this.uploadedFiles[uploadId] = result;
      
      // You can now send the file to your backend
      // this.uploadService.uploadFile(result.file).subscribe(...);
    }
  }

  onFileRemove(uploadId: string) {
    console.log(`File removed from ${uploadId}`);
    delete this.uploadedFiles[uploadId];
  }
}
