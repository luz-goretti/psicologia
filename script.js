function abrirWhatsApp(){
  const telefono = "5210000000000"; // CAMBIA AQUÍ EL NÚMERO REAL
  const mensaje = "Hola, me gustaría agendar una cita psicológica.";
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

