import { useId, useState } from 'react';
import { FiUploadCloud, FiX } from 'react-icons/fi';
import OptimizedImage from './OptimizedImage.jsx';
import { compressImage } from '../../utils/images.js';

function ImageUpload({
  label = 'Upload Images',
  hint = 'PNG, JPG, or WebP. Images are compressed for faster mobile loading.',
  value = [],
  onChange,
  multiple = true,
}) {
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const images = Array.isArray(value) ? value.filter(Boolean) : value ? [value] : [];

  const updateImages = (nextImages) => {
    if (!onChange) return;
    onChange(multiple ? nextImages : nextImages[0] || '');
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((file) => file.type.startsWith('image/'));
    if (!files.length) return;

    setUploading(true);
    try {
      const uploaded = await Promise.all(files.map((file) => compressImage(file)));
      updateImages(multiple ? [...images, ...uploaded] : uploaded.slice(0, 1));
    } finally {
      setUploading(false);
    }
  };

  const handleChange = async (event) => {
    await handleFiles(event.target.files);
    event.target.value = '';
  };

  const handleDrop = async (event) => {
    event.preventDefault();
    await handleFiles(event.dataTransfer.files);
  };

  const handleRemove = (image) => {
    updateImages(images.filter((item) => item !== image));
  };

  return (
    <div className="image-upload-ui">
      <p className="form-field__label">{label}</p>
      <label
        className="image-upload-ui__dropzone"
        htmlFor={inputId}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <FiUploadCloud aria-hidden="true" />
        <p>{uploading ? 'Compressing images...' : 'Drag and drop images here or browse files'}</p>
        <span>{hint}</span>
      </label>
      <input
        id={inputId}
        className="image-upload-ui__input"
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleChange}
        disabled={uploading}
      />
      {images.length > 0 && (
        <div className="image-upload-ui__previews" aria-label="Uploaded image previews">
          {images.map((image, index) => (
            <div className="image-upload-ui__preview" key={`${image.slice(0, 32)}-${index}`}>
              <OptimizedImage src={image} alt={`Uploaded preview ${index + 1}`} width={240} loading="lazy" />
              <button type="button" aria-label={`Remove uploaded image ${index + 1}`} onClick={() => handleRemove(image)}>
                <FiX aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
