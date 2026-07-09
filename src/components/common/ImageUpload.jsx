function ImageUpload({ label = 'Image Upload (UI only)', hint = 'Backend integration pending' }) {
  return (
    <div className="image-upload-ui">
      <p className="form-field__label">{label}</p>
      <div className="image-upload-ui__dropzone" role="presentation">
        <p>Drag & drop images here or click to browse</p>
        <span>{hint}</span>
      </div>
    </div>
  );
}

export default ImageUpload;
