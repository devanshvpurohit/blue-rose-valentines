// Data for Valentine's Week
const valentineData = [
    {
        day: "Rose Day",
        icon: "fas fa-fan",
        quotes: [
            "Like a blue rose, my love for you is rare, mysterious, and endless. You are the magic in my ordinary world.",
            "A single rose can be my garden... a single friend, my world. You are that rose.",
            "In a world of red roses, I chose you—my beautiful mystery.",
            "The blue rose whispers of a love that is impossible to others, but inevitable for us."
        ],
        speciality: "Celebrating the beginning with the rarest of blooms."
    },
    {
        day: "Propose Day",
        icon: "fas fa-heart",
        quotes: [
            "I don't need the whole world, just a small corner of it with you. Will you walk this path of mystery with me?",
            "Grow old along with me! The best is yet to be.",
            "I promise to hold your hand through every mystery life throws our way.",
            "You are the only story I want to tell forever."
        ],
        speciality: "A confession from the depths of the soul."
    },
    {
        day: "Chocolate Day",
        icon: "fas fa-cookie-bite",
        quotes: [
            "Your love is sweeter than the finest truffle, and more addictive than the darkest cocoa. You are my favorite indulgence.",
            "All you need is love. But a little chocolate now and then doesn't hurt.",
            "You are the sweetness that makes my life complete.",
            "Life is like a box of chocolates, and I'm just glad I found you."
        ],
        speciality: "Sweetness that lingers like a beautiful memory."
    },
    {
        day: "Teddy Day",
        icon: "fas fa-paw",
        quotes: [
            "Soft, warm, and always there to hold. You are my comfort in the storm, my safe haven.",
            "Ready to be your teddy bear for life, giving you warm hugs whenever you need them.",
            "Sending you a teddy to say, you are bear-y special to me!",
            "When everyone else lets you down, I'll be there to hug you tight."
        ],
        speciality: "A symbol of the comfort we find in each other's arms."
    },
    {
        day: "Promise Day",
        icon: "fas fa-hand-holding-heart",
        quotes: [
            "I promise to be the calm in your chaos, the light in your dark, and the blue rose in your garden forever.",
            "I promise to love you not just for who you are, but for who I am when I am with you.",
            "Promises are the glue that keeps us together. I promise to never let go.",
            "My promise is a lifetime of adventure and love with you."
        ],
        speciality: "Vows that bind our souls across time."
    },
    {
        day: "Hug Day",
        icon: "fas fa-people-arrows",
        quotes: [
            "In your arms, time stands still. It's the only place where I truly belong.",
            "A hug is the shortest distance between friends and the best way to say I love you.",
            "Your hugs are my favorite place to be.",
            "Sometimes a hug is all you need to make everything better."
        ],
        speciality: "The warmth that melts away all fears."
    },
    {
        day: "Kiss Day",
        icon: "fas fa-kiss-wink-heart",
        quotes: [
            "A kiss is a secret told to the mouth instead of the ear; kisses are the messengers of love and tenderness.",
            "Kiss me and you will see how important I am.",
            "Soul meets soul on lovers' lips.",
            "One kiss from you changes my whole day."
        ],
        speciality: "The silent language of our hearts."
    },
    {
        day: "Valentine's Day",
        icon: "fas fa-infinity",
        quotes: [
            "You are my blue rose, my rare find, my forever Valentine. Loving you is the greatest adventure of my life.",
            "Loved you yesterday, love you still, always have, always will.",
            "Every love story is beautiful, but ours is my favorite.",
            "To the world you may be one person, but to me you are the whole world."
        ],
        speciality: "The celebration of an eternal bond."
    }
];

// DOM Elements
const cardsContainer = document.querySelector('.cards-container');
const modal = document.getElementById('quote-modal');
const closeBtn = document.querySelector('.close-btn');
const modalDay = document.getElementById('modal-day');
// modalDate removed
const modalQuote = document.getElementById('modal-quote');
const loader = document.getElementById('loader');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Inject Cards
    valentineData.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="card-day">${item.day}</div>
            <i class="${item.icon} card-icon"></i>
        `;
        card.addEventListener('click', () => openModal(item));
        cardsContainer.appendChild(card);
    });

    // Remove Loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1000);
    }, 2000);

    // Scroll Indicator
    document.querySelector('.scroll-indicator').addEventListener('click', () => {
        document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' });
    });

    // Three.js Initialization
    initThreeJS();
});

// Modal Logic
function openModal(item) {
    modalDay.textContent = item.day;
    // Pick a random quote
    const randomQuote = item.quotes[Math.floor(Math.random() * item.quotes.length)];
    modalQuote.textContent = randomQuote;

    modal.classList.add('active');
    modal.classList.remove('hidden');
}

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    setTimeout(() => modal.classList.add('hidden'), 300);
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
});

// Three.js Logic for Rose Petals
function initThreeJS() {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x2e86de, 1, 100);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);

    // Particles (Rose Petals)
    const petals = [];
    const petalCount = 70;
    const loader = new THREE.TextureLoader();

    loader.load('assets/petal.png', (texture) => {
        const petalGeometry = new THREE.PlaneGeometry(0.5, 0.5);
        const petalMaterial = new THREE.MeshLambertMaterial({
            map: texture,
            transparent: true,
            side: THREE.DoubleSide,
            emissive: 0x0a1a2f, // slight glow
            emissiveIntensity: 0.2
        });

        for (let i = 0; i < petalCount; i++) {
            const petal = new THREE.Mesh(petalGeometry, petalMaterial);

            // Random start positions
            petal.position.x = (Math.random() - 0.5) * 15;
            petal.position.y = (Math.random() - 0.5) * 15 + 5; // Start higher up
            petal.position.z = (Math.random() - 0.5) * 10;

            // Random rotation
            petal.rotation.x = Math.random() * Math.PI;
            petal.rotation.y = Math.random() * Math.PI;

            // Custom properties for animation
            petal.userData = {
                velocity: Math.random() * 0.02 + 0.01,
                rotationSpeed: {
                    x: Math.random() * 0.01,
                    y: Math.random() * 0.02
                },
                sway: Math.random() * 0.02
            };

            scene.add(petal);
            petals.push(petal);
        }
    });

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        petals.forEach(petal => {
            petal.position.y -= petal.userData.velocity;
            petal.rotation.x += petal.userData.rotationSpeed.x;
            petal.rotation.y += petal.userData.rotationSpeed.y;
            petal.position.x += Math.sin(Date.now() * 0.001) * petal.userData.sway; // Gentle Sway

            // Reset when out of view
            if (petal.position.y < -7) {
                petal.position.y = 7;
                petal.position.x = (Math.random() - 0.5) * 15;
                petal.velocity = Math.random() * 0.02 + 0.01;
            }
        });

        // Mouse interaction (Subtle camera movement)
        // camera.position.x += (mouseX - camera.position.x) * 0.05;
        // camera.position.y += (-mouseY - camera.position.y) * 0.05;
        // camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
