import React, { useEffect } from 'react';
import { Box, Link, styled } from '@mui/material';
import { Card, CardContent, IconButton } from '@mui/material';
import Typography from '../Typography';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import CircularProgressWithLabel from './components/CircularProgressWithLabel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import theme from '../../styles/theme';
export interface IFileData {
  file: File;
  name: string;
  size: number;
  progress: number;
  error?: string;
}
export interface IFileUploadProps {
  files: IFileData[];
  setFiles: React.Dispatch<React.SetStateAction<IFileData[]>>;
  maxSize?: number;
  maxFiles?: number;
  acceptedTypes?: string[];
  onFileChange?: (files: IFileData[]) => void;
  onRemoveFile?: (fileName: string) => void;
  onUploadError?: (errorType: string, error: string | number) => void;
  showFileSize?: boolean;
  uploadFile?: (file: File, onProgress: (progress: number) => void) => void;
  validatorIA?: boolean | ((file: File) => boolean | Promise<boolean>);
}

const DropzoneContainer = styled('div')({
  border: '2px dashed rgba(0, 0, 0, 0.15)',
  borderRadius: '0.5rem',
  padding: '2rem',
  textAlign: 'center',
  cursor: 'pointer',
  marginBottom: '1rem',
  position: 'relative',
});

const DropHere = styled(Typography)(({ theme }) => ({
  display: 'none',
  [theme.breakpoints.up('lg')]: {
    display: 'inline-block',
    fontWeight: '600',
  },
}));
const SelectFile = styled(Link)({
  color: 'primary',
  display: 'inline-block',
  margin: '0.75rem 0',
});

const FileInput = styled('input')({
  position: 'absolute',
  width: '100%',
  height: '100%',
  opacity: 0,
  cursor: 'pointer',
  top: 0,
  left: 0,
});

const FileCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '0.75rem',
  padding: '0.25rem',
  boxShadow: theme.shadows[1],
}));

const FileUpload = ({
  files,
  setFiles,
  maxSize = 3 * 1024 * 1024,
  acceptedTypes = ['application/pdf', 'image/png', 'image/jpeg'],
  maxFiles = 5,
  onFileChange,
  onRemoveFile,
  onUploadError,
  showFileSize = true,
  uploadFile,
  validatorIA,
}: IFileUploadProps) => {
  const isMaxFilesReached =
    files.filter((file) => !file.error).length >= maxFiles;

  const formatos = acceptedTypes.map((type) => {
    const subtype = type.split('/')[1].toUpperCase();
    return subtype === 'JPEG' ? 'JPG/JPEG' : subtype;
  });
  const formatsTextInput = formatos.join(', ');
  const formatosTexto = formatsTextInput.replace(/, ([^,]*)$/, ' o $1');
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isMaxFilesReached) {
      const newFiles = Array.from(event.dataTransfer.files);
      handleFiles(newFiles);
    }
  };

  const handleFiles = (selectedFiles: File[]) => {
    const invalidFiles: IFileData[] = [];

    const validFiles = selectedFiles.filter((file) => {
      const isValidType = acceptedTypes.includes(file.type);
      const isValidSize = file.size <= maxSize;
      const alreadyExists = files.some(
        (existingFile) => existingFile.name === file.name,
      );

      if (!isValidType) {
        invalidFiles.push({
          file,
          name: file.name,
          size: file.size,
          progress: 0,
          error: `El comprobante no tiene el formato correcto (${formatosTexto}).`,
        });
        if (onUploadError)
          onUploadError('Unsupported file extension', file.type);
        return false;
      }
      if (!isValidSize) {
        invalidFiles.push({
          file,
          name: file.name,
          size: file.size,
          progress: 0,
          error: `El comprobante supera el tamaño máximo de ${
            maxSize / (1024 * 1024)
          }MB.`,
        });
        if (onUploadError) onUploadError('File size exceeded', file.size);
        return false;
      }
      if (alreadyExists) return false;

      return true;
    });
    const currentValidFiles = files.filter((file) => !file.error).length;
    const availableSlots = maxFiles - currentValidFiles;
    const validFilesLimited = validFiles.slice(0, availableSlots);

    const formattedValidFiles = validFilesLimited.map((file) => ({
      file,
      name: file.name,
      size: file.size,
      progress: 0,
    }));

    setFiles((prev) => {
      const updatedFiles = [...prev, ...formattedValidFiles, ...invalidFiles];
      if (onFileChange) onFileChange(updatedFiles);
      return updatedFiles;
    });

    formattedValidFiles.forEach((fileData) => {
      if (uploadFile) {
        uploadFile(fileData.file, (progress) => {
          setFiles((prevFiles) =>
            prevFiles.map((f) =>
              f.name === fileData.name ? { ...f, progress } : f,
            ),
          );
        });
      }
    });
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isMaxFilesReached) {
      const selectedFiles = Array.from(event.target.files || []);
      handleFiles(selectedFiles);
      event.target.value = '';
    }
  };

  const removeFile = (fileName: string) => {
    setFiles((prev) => {
      const updatedFiles = prev.filter((file) => file.name !== fileName);
      if (onRemoveFile) onRemoveFile(fileName);
      return updatedFiles;
    });
  };

  useEffect(() => {
    const revalidateFiles = async () => {
      if (!validatorIA) return;

      const updatedFiles = await Promise.all(
        files.map(async (fileData) => {
          if (fileData.error) return fileData;

          if (onUploadError)
            onUploadError('IA_processing_error', fileData.name);
          return {
            ...fileData,
            error:
              'El comprobante no pasó la validación por inteligencia artificial. Verificá que se vean bien el CBU/CVU y el monto. Si persiste, escribí a soporte@alquilerargentina.com',
          };
        }),
      );

      const hasChanges = updatedFiles.some(
        (f, i) => f.error !== files[i].error,
      );

      if (hasChanges) {
        setFiles(updatedFiles);
        if (onFileChange) onFileChange(updatedFiles);
      }
    };

    revalidateFiles();
  }, [files, validatorIA]);

  return (
    <Box>
      <DropzoneContainer
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        sx={{
          opacity: isMaxFilesReached ? 0.5 : 1,
        }}
      >
        <FileInput
          type="file"
          multiple
          onChange={handleFileSelect}
          data-testid="file-input"
          disabled={isMaxFilesReached}
        />
        <UploadFileOutlinedIcon color="primary" />
        <Box>
          <SelectFile
            underline="always"
            onClick={(e) => e.preventDefault()}
            sx={{ pointerEvents: isMaxFilesReached ? 'none' : 'auto' }}
          >
            Seleccioná un archivo
          </SelectFile>{' '}
          <DropHere>o arrastralo acá</DropHere>
        </Box>
        <Typography
          variant="caption"
          color="rgba(0, 0, 0, 0.6)"
          display="block"
        >
          {formatsTextInput} (max. {maxSize / (1024 * 1024)}MB)
        </Typography>
      </DropzoneContainer>

      {files.map(({ name, size, progress, error }) => (
        <FileCard
          key={name}
          variant="outlined"
          sx={{
            [theme.breakpoints.up('sm')]: {
              padding: '0.75rem',
            },
          }}
        >
          <UploadFileOutlinedIcon color={error ? 'error' : 'primary'} />
          <CardContent
            sx={{
              flexGrow: 1,
              padding: '0 0 0 0.25rem',
              maxWidth: 'calc(100% - 4rem)',
            }}
          >
            <Typography
              variant="body2"
              fontWeight="600"
              color={error ? 'error' : 'inherit'}
              textOverflow="ellipsis"
              overflow="hidden"
            >
              {name}
            </Typography>
            {error && (
              <Typography
                variant="body2"
                color="error"
                display="block"
                fontSize="0.75rem"
              >
                {error}
              </Typography>
            )}
            {showFileSize && !error && (
              <Typography variant="body2" color="rgba(0, 0, 0, 0.6)">
                {progress !== 100
                  ? `${Math.round(size / 1024)} kb • Adjuntando`
                  : `${Math.round(size / 1024)} kb • Completado`}
              </Typography>
            )}
          </CardContent>
          {progress === 100 || error ? (
            <IconButton onClick={() => removeFile(name)}>
              <DeleteIcon />
            </IconButton>
          ) : (
            <></>
          )}

          {error ? (
            <CancelIcon
              color="error"
              sx={{
                marginLeft: {
                  xs: '0.25rem',
                  sm: '0.5rem',
                },
                fontSize: '2rem',
              }}
            />
          ) : progress === 100 ? (
            <CheckCircleIcon
              color="success"
              sx={{
                marginLeft: {
                  xs: '0.25rem',
                  sm: '0.5rem',
                },
                fontSize: '2rem',
              }}
            />
          ) : (
            <CircularProgressWithLabel value={progress} />
          )}
        </FileCard>
      ))}
    </Box>
  );
};

export default FileUpload;
