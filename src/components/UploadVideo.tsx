import { JSX, useState } from "react";

export default function UploadVideo(): JSX.Element {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [youtubeLink, setYoutubeLink] = useState("");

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

      setYoutubeLink(data.youtubeLink);
      setStatus("Upload concluído!");
    } catch (err: any) {
      console.error(err);
      setStatus("Erro: " + (err.message || err));
    }
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <h3>Enviar vídeo para YouTube</h3>
      <input type="file" accept="video/*" onChange={handleFile} />
      <button onClick={handleUpload} style={{ marginTop: 8 }}>Guardar Video</button>
      <p>{status}</p>
      {youtubeLink && (
        <div>
          <p>Vídeo publicado:</p>
          <a href={youtubeLink} target="_blank" rel="noopener noreferrer">{youtubeLink}</a>
          <iframe
            width="560"
            height="315"
            src={youtubeLink.replace("watch?v=", "embed/")}
            title="YouTube video"
            allowFullScreen
            style={{ marginTop: 8 }}
          />
        </div>
      )}
    </div>
  );
}