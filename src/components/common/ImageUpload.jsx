import { useId } from 'react';
import { FiUploadCloud, FiX } from 'react-icons/fi';

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ImageUpload({
  label = 'Upload Images',
  hint = 'PNG, JPG, or WebP.',
  value = [],
  onChange,
  multiple = true,
}) {
  const inputId = useId();
  const images = Array.isArray(value) ? value.filter(Boolean) : value ? [value] : [];

  const updateImages = (nextImages) => {
    if (!onChange) return;
    onChange(multiple ? nextImages : nextImages[0] || '');
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((file) => file.type.startsWith('image/'));
    if (!files.length) return;
    const uploaded = await Promise.all(files.map(readFile));
    updateImages(multiple ? [...images, ...uploaded] : uploaded.slice(0, 1));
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
        <p>Drag and drop images here or browse files</p>
        <span>{hint}</span>
      </label>
      <input
        id={inputId}
        className="image-upload-ui__input"
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleChange}
      />
      {images.length > 0 && (
        <div className="image-upload-ui__previews" aria-label="Uploaded image previews">
          {images.map((image, index) => (
            <div className="image-upload-ui__preview" key={`${image}-${index}`}>
              <img src={image} alt={`Uploaded preview ${index + 1}`} />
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
