import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { useState } from 'react';
import FileUpload from './index';

interface IFileData {
  file: File;
  name: string;
  size: number;
  progress: number;
}

export default {
  title: 'FileUpload',
  component: FileUpload,
} as ComponentMeta<typeof FileUpload>;

const fakeUploadService = (
  file: File,
  onProgress: (progress: number) => void,
) => {
  return new Promise<{ success: boolean }>((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      onProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        resolve({ success: true });
      }
    }, 300);
  });
};

const Template: ComponentStory<typeof FileUpload> = (args) => {
  const [files, setFiles] = useState<IFileData[]>([]);

  return (
    <FileUpload
      {...args}
      files={files}
      setFiles={setFiles}
      uploadFile={fakeUploadService}
    />
  );
};

export const Default = Template.bind({});
Default.args = {
  maxSize: 3 * 1024 * 1024, // Max file size (Default: 3MB)
  maxFiles: 5,
  acceptedTypes: ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'], // Accepted file types
  onFileChange: (newFiles: IFileData[]) =>
    console.log('Archivos seleccionados', newFiles), // Callback to handle selected files
  onRemoveFile: (fileName: string) =>
    console.log('Archivo eliminado', fileName), // Callback for file deletion
  onUploadError: (errorType: string, fileError: string | number) =>
    console.log('Error', errorType, fileError),
  showFileSize: true,
};
