// 🎂 BIRTHDAY WEBSITE CONFIGURATION 🎂

const CONFIG = {
    name: "Mommy",
    
    birthday: {
        month: 3,
        day: 10,
        year: 2026,
        timezone: "America/Chicago"  // Illinois timezone
    },

    numberOfCandles: 7,  // 👈 CHANGE THIS

    message: `
        <p>I want to take this special moment to thank you from the bottom of my heart for everything you do for me.</p>
        
        <p>Even though we are miles apart—you in Illinois and me here in the Philippines—your love, support, and generosity have never felt distant. You have been my pillar of strength, supporting my studies and making sure I have everything I need.</p>
        
        <p>Your kindness and sacrifice mean more to me than words can express. Because of you, I am able to pursue my dreams and build a better future. Every day, I am grateful for your unwavering support.</p>
        
        <p>I pray that God blesses you with wonderful health, boundless happiness, and many more beautiful years ahead. You deserve all the love and joy in the world, Mommy.</p>
        
        <p>Thank you for being the amazing person you are. I love you so much, and I hope this special day brings you as much happiness as you have brought into my life.</p>
        
        <p><strong>Happy Birthday, Mommy! 🎂🎉💖</strong></p>
    `,

    photo: {
        enabled: true,
        url: "mommy-photo.jpg"  // 👈 Put photo file here
    },

    music: {
        enabled: true,
        autoplay: false,
        url: "https://res.cloudinary.com/dpkcv1sne/video/upload/v1773038928/HAPPY_Birthday_Song_Happy_Birthday_to_You_ne3vh0.mp3",  // 👈 Add Cloudinary URL
        volume: 0.7
    },

    colors: {
        primary: "#ff69b4",
        secondary: "#ffd700",
        accent: "#e6a8d7",
        background1: "#fff5f7",
        background2: "#fffacd"
    }
};

window.BIRTHDAY_CONFIG = CONFIG;
