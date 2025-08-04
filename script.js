document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const teddy = document.getElementById('teddy');
    const message = document.getElementById('message');
    const container = document.getElementById('main-container');

    let noClickCount = 0;
    const noMessages = [
        "Are you sure? 😥",
        "Please? My fluffy heart can't take it.",
        "I'll be the saddest teddy bear ever...",
        "Okay, but what if I say pretty please?",
        "Reconsidering is a great idea, right?",
        "The 'Yes' button looks lonely... give it a click!"
    ];

    // Image URLs for different states
    const sadTeddy = 'https://i.imgur.com/Isi2vW2.png';
    const cryingTeddy = 'https://i.imgur.com/c4aY4y9.png';
    const happyTeddy = 'https://i.imgur.com/vHqY7bV.png';

    noBtn.addEventListener('click', () => {
        noClickCount++;
        const growthFactor = 1 + noClickCount * 0.4;
        const fontSize = 1.2 + noClickCount * 0.2;

        yesBtn.style.transform = `scale(${growthFactor})`;
        yesBtn.style.fontSize = `${fontSize}rem`;
        
        teddy.src = cryingTeddy;
        message.textContent = noMessages[noClickCount % noMessages.length];
        
        if (noClickCount > 5) {
             const finalContainer = document.createElement('div');
             finalContainer.className = 'container';
             finalContainer.innerHTML = `<p style="font-size: 2rem; color: #ff8fab;">Please say yes!</p>`;
             document.body.innerHTML = '';
             document.body.appendChild(finalContainer);
             document.body.appendChild(yesBtn);
             yesBtn.style.position = 'absolute';
             yesBtn.style.transform = 'scale(5)';
        }
    });

    yesBtn.addEventListener('click', () => {
        container.innerHTML = `
            <img src="${happyTeddy}" alt="Happy Teddy Bear" id="teddy" class="happy-teddy"/>
            <p id="message" style="font-size: 1.5rem;">YAY! Thank you! I promise to be better! ❤️</p>
        `;
        document.body.style.background = '#ffd1dc'; // Brighter pink
    });
});
