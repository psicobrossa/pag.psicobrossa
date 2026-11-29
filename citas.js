(() => {
    // Editá este arreglo para agregar, quitar o corregir citas de la portada.
    const citas = [
        {
            texto: 'el inconsciente está estructurado como un lenguaje',
            autor: 'Jacques Lacan',
            obra: 'El seminario, libro 11, cap. II (Paidós)',
        },
        {
            texto: 'el deseo del hombre es el deseo del Otro',
            autor: 'Jacques Lacan',
            obra: 'Subversión del sujeto',
        },
        {
            texto: 'pienso donde no soy, luego soy donde no pienso',
            autor: 'Jacques Lacan',
            obra: 'La instancia de la letra',
        },
    ];

    if (!citas.length) return;

    const cita = citas[Math.floor(Math.random() * citas.length)];
    const figura = document.querySelector('.hero-quote');
    figura.querySelector('q').textContent = cita.texto;
    figura.querySelector('figcaption span').textContent = cita.autor;
    figura.querySelector('cite').textContent = cita.obra;
    figura.hidden = false;
})();
