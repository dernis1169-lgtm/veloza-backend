const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const videos = [
    {
        id: "1",
        title: "Welcome to Veloza",
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnailUrl: "https://static.posters.cz/image/750/71914.jpg",
        userName: "Champion",
        userAvatar: "https://lh3.googleusercontent.com/a/...",
        likesCount: 120,
        description: "Это твой первый сервер для приложения Veloza!"
    },
    {
        id: "2",
        title: "Veloza Video 2",
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        thumbnailUrl: "https://static.posters.cz/image/750/71914.jpg",
        userName: "Admin",
        userAvatar: "https://lh3.googleusercontent.com/a/...",
        likesCount: 450,
        description: "Второе тестовое видео для проверки ленты."
    }
];

app.get('/api/videos', (req, res) => {
    res.json(videos);
});

app.get('/', (req, res) => {
    res.send('Veloza Server is Running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
