// Login de administrador
function loginAdmin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  if (user === "admin" && pass === "admin123") {
    window.location.href = "admin.html";
  } else {
    alert("❌ Credenciales incorrectas");
  }
}
function openModal(modalId) {
  document.getElementById(modalId).style.display = "block";

  if (modalId === "ingresoModal") {
    startCamera("video");
  } else if (modalId === "egresoModal") {
    startCamera("videoEgreso");
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
  stopCamera();
}
async function startCamera(videoId) {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    document.getElementById(videoId).srcObject = stream;
  } catch (err) {
    console.error("Error al acceder a la cámara:", err);
    alert("No se pudo acceder a la cámara. Verifique los permisos.");
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
}
