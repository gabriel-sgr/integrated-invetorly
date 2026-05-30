import express from 'express';
import VisitorIn from '../models/VisitorIn.js';
import VisitorOut from '../models/VisitorOut.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { from, to } = req.query;
    const fromDate = from ? new Date(from) : new Date(0);
    const toDate = to ? new Date(to) : new Date();
    toDate.setHours(23, 59, 59, 999);

    const checkIns = await VisitorIn.find({
      timein: { $gte: fromDate, $lte: toDate },
    });
    const checkOuts = await VisitorOut.find({
      timeout: { $gte: fromDate, $lte: toDate },
    });

    const checkedOutIds = new Set(checkOuts.map((o) => o.vinid));
    const stillInside = checkIns.filter((v) => !checkedOutIds.has(v.vinid));

    const purposeCounts = {};
    checkIns.forEach((v) => {
      const p = v.purpose || 'Unknown';
      purposeCounts[p] = (purposeCounts[p] || 0) + 1;
    });

    const durations = [];
    for (const out of checkOuts) {
      const checkIn = checkIns.find((i) => i.vinid === out.vinid);
      if (checkIn) {
        const mins = (new Date(out.timeout) - new Date(checkIn.timein)) / 60000;
        if (mins >= 0) durations.push(mins);
      }
    }

    const avgDurationMinutes =
      durations.length > 0
        ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length)
        : 0;

    const dailyBreakdown = {};
    checkIns.forEach((v) => {
      const day = new Date(v.timein).toISOString().slice(0, 10);
      if (!dailyBreakdown[day]) {
        dailyBreakdown[day] = { date: day, checkIns: 0, checkOuts: 0 };
      }
      dailyBreakdown[day].checkIns += 1;
    });
    checkOuts.forEach((v) => {
      const day = new Date(v.timeout).toISOString().slice(0, 10);
      if (!dailyBreakdown[day]) {
        dailyBreakdown[day] = { date: day, checkIns: 0, checkOuts: 0 };
      }
      dailyBreakdown[day].checkOuts += 1;
    });

    res.json({
      period: { from: fromDate, to: toDate },
      summary: {
        totalCheckIns: checkIns.length,
        totalCheckOuts: checkOuts.length,
        currentlyInside: stillInside.length,
        averageVisitMinutes: avgDurationMinutes,
      },
      purposeBreakdown: Object.entries(purposeCounts)
        .map(([purpose, count]) => ({ purpose, count }))
        .sort((a, b) => b.count - a.count),
      dailyBreakdown: Object.values(dailyBreakdown).sort((a, b) =>
        a.date.localeCompare(b.date)
      ),
      recentCheckIns: checkIns
        .sort((a, b) => new Date(b.timein) - new Date(a.timein))
        .slice(0, 10),
      recentCheckOuts: checkOuts
        .sort((a, b) => new Date(b.timeout) - new Date(a.timeout))
        .slice(0, 10),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to generate report' });
  }
});

export default router;
