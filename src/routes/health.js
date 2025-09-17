export default function healthRoutes(app) {
    app.get('/health', (req, res) => {
        res.status(200).json({ status: 'OK' });
    });
}