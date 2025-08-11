import ping from 'ping';

export default async function handler(req, res) {
  const target = req.query.target || '8.8.8.8';

  try {
    const result = await ping.promise.probe(target);
    res.status(200).json({
      target,
      latency: result.alive ? parseFloat(result.time) : null,
      status: result.alive ? 'online' : 'offline',
      time: Date.now()
    });
  } catch (err) {
    res.status(500).json({ error: 'Ping failed' });
  }
}
