import Router from 'express';

export const health = Router();

health.get('/health', async (_req, res) => {
    try {
        res.json({ ok: true, service: 'human', face: true });
    } catch (e:any) {
        res.status(500).json({ ok: false, error: e.message });
    }
});