const canvas = document.getElementById('flame-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

// Classe che rappresenta una singola scintilla del flusso di fuoco ad onde
class FlameParticle {
    constructor(angle, waveOffset) {
        this.baseAngle = angle; // Angolo iniziale dell'orbita
        this.angularSpeed = Math.random() * 0.02 + 0.01; // Velocità di rotazione continua
        this.waveOffset = waveOffset; // Sfalsamento dell'onda
        
        // CORREZIONE: Raggio ampliato (da 190px a 260px) per orbitare FUORI dai petali della rosa
        this.baseRadius = Math.random() * 60 + 190; 
        this.waveAmplitude = Math.random() * 35 + 20; // Quanto l'onda devia dal cerchio (effetto lingua di fuoco)
        this.waveFrequency = Math.random() * 3 + 3;  // Frequenza delle onde
        
        this.x = 0;
        this.y = 0;
        
        this.size = Math.random() * 4 + 1.5; // Scintille leggermente più grandi e visibili
        this.alpha = 1;
        this.decay = Math.random() * 0.01 + 0.005; // Velocità di dissolvenza
        
        // Palette colori super vivace (Rosso vivo, Arancio acceso, Oro neon)
        const rand = Math.random();
        if (rand > 0.6) {
            this.color = `hsla(${Math.random() * 15 + 12}, 100%, 55%, `; 
        } else if (rand > 0.2) {
            this.color = `hsla(${Math.random() * 10}, 100%, 50%, `; 
        } else {
            this.color = `hsla(${Math.random() * 15 + 45}, 100%, 60%, `; 
        }
    }

    update() {
        // Fa avanzare la rotazione all'infinito
        this.baseAngle += this.angularSpeed;
        
        // Effetto onda: calcola la fluttuazione del raggio usando il seno trigonometrico
        const wave = Math.sin(this.baseAngle * this.waveFrequency + this.waveOffset) * this.waveAmplitude;
        const currentRadius = this.baseRadius + wave;
        
        // Coordinate matematiche centrate perfettamente rispetto allo schermo
        const centerX = width / 2;
        const centerY = height / 2; 
        
        this.x = centerX + Math.cos(this.baseAngle) * currentRadius;
        this.y = centerY + Math.sin(this.baseAngle) * currentRadius;
        
        // Consuma la particella nel tempo
        this.alpha -= this.decay;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.fill();
    }
}

const particles = [];

// Ciclo di rendering ad alta frequenza
function render() {
    // Lascia una scia nera soffusa per l'effetto fluidità del fuoco
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, width, height);
    
    // Fusione della luce (effetto Neon/Incandescente)
    ctx.globalCompositeOperation = 'lighter';
    
    // CORREZIONE: Genera un flusso continuo massiccio (5 nuove particelle ad ogni singolo frame!)
    for (let k = 0; k < 5; k++) {
        const angle = Math.random() * Math.PI * 2;
        const offset = Math.random() * Math.PI * 2;
        particles.push(new FlameParticle(angle, offset));
    }
    
    // Aggiorna e disegna le fiamme attive
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        
        // Rimuove le particelle spente per non appesantire la memoria
        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    
    // Ripristina il layer standard per il prossimo frame
    ctx.globalCompositeOperation = 'source-over';
    
    requestAnimationFrame(render);
}

// Avvia l'animazione delle fiamme
render();