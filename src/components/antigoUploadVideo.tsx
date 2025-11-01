import { JSX, useState } from "react";

export default function UploadVideo(): JSX.Element {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [driveLink, setDriveLink] = useState("");
  const [downloadLink, setDownloadLink] = useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFile(e.target.files?.[0] || null);

  const handleUpload = async () => {
    if (!file) return alert("Escolhe um vídeo primeiro");
    setStatus("Enviando...");

    const formData = new FormData();
    formData.append("video", file);
    formData.append("title", file.name);
    formData.append("description", "Vídeo enviado da plataforma");

    try {
      const res = await fetch("http://localhost:5000/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Erro no upload");

      setDriveLink(data.driveLink);
      setDownloadLink(data.downloadLink);
      setStatus("Upload concluído!");
    } catch (err: any) {
      console.error(err);
      setStatus("Erro: " + (err.message || err));
    }
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <h3>Enviar vídeo para Google Drive</h3>
      <input type="file" accept="video/*" onChange={handleFile} />
      <button onClick={handleUpload} style={{ marginTop: 8 }}>Guardar Video</button>
      <p>{status}</p>
      {driveLink && (
        <div style={{ marginTop: 8 }}>
          <p>Link para visualizar:</p>
          <a href={driveLink} target="_blank" rel="noopener noreferrer">{driveLink}</a>
          <p>Link para download:</p>
          <a href={downloadLink} download>{downloadLink}</a>
        </div>
      )}
    </div>
  );
}