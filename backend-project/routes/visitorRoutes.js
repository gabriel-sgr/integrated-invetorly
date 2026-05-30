import express from 'express';
import VisitorIn from '../models/VisitorIn.js';
import VisitorOut from '../models/VisitorOut.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

// Check-ins
router.get('/in', async (req, res) => {
  try {
    const records = await VisitorIn.find().sort({ timein: -1 });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch check-ins' });
  }
});

router.post('/in', async (req, res) => {
  try {
    const { vinname, timein, purpose } = req.body;
    if (!vinname?.trim() || !purpose?.trim()) {
      return res.status(400).json({ message: 'Visitor name and purpose are required' });
    }

    const record = await VisitorIn.create({
      vinid: generateId('VIN'),
      vinname: vinname.trim(),
      timein: timein ? new Date(timein) : new Date(),
      purpose: purpose.trim(),
    });

    res.status(201).json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create check-in' });
  }
});

router.put('/in/:vinid', async (req, res) => {
  try {
    const { vinname, timein, purpose } = req.body;
    const record = await VisitorIn.findOneAndUpdate(
      { vinid: req.params.vinid },
      {
        ...(vinname && { vinname: vinname.trim() }),
        ...(timein && { timein: new Date(timein) }),
        ...(purpose && { purpose: purpose.trim() }),
      },
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({ message: 'Check-in record not found' });
    }
    res.json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update check-in' });
  }
});

router.delete('/in/:vinid', async (req, res) => {
  try {
    const record = await VisitorIn.findOneAndDelete({ vinid: req.params.vinid });
    if (!record) {
      return res.status(404).json({ message: 'Check-in record not found' });
    }
    await VisitorOut.deleteMany({ vinid: req.params.vinid });
    res.json({ message: 'Check-in and related check-outs deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete check-in' });
  }
});

// Check-outs
router.get('/out', async (req, res) => {
  try {
    const records = await VisitorOut.find().sort({ timeout: -1 });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch check-outs' });
  }
});

router.get('/active', async (req, res) => {
  try {
    const checkIns = await VisitorIn.find().sort({ timein: -1 });
    const checkOuts = await VisitorOut.find();
    const checkedOutIds = new Set(checkOuts.map((o) => o.vinid));
    const active = checkIns.filter((v) => !checkedOutIds.has(v.vinid));
    res.json(active);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch active visitors' });
  }
});

router.post('/out', async (req, res) => {
  try {
    const { vinid, timeout } = req.body;
    if (!vinid) {
      return res.status(400).json({ message: 'Check-in ID (vinid) is required' });
    }

    const checkIn = await VisitorIn.findOne({ vinid });
    if (!checkIn) {
      return res.status(404).json({ message: 'Check-in record not found' });
    }

    const existing = await VisitorOut.findOne({ vinid });
    if (existing) {
      return res.status(400).json({ message: 'Visitor already checked out' });
    }

    const record = await VisitorOut.create({
      voutid: generateId('VOUT'),
      vinid,
      timeout: timeout ? new Date(timeout) : new Date(),
    });

    res.status(201).json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create check-out' });
  }
});

router.put('/out/:voutid', async (req, res) => {
  try {
    const { timeout } = req.body;
    const record = await VisitorOut.findOneAndUpdate(
      { voutid: req.params.voutid },
      { ...(timeout && { timeout: new Date(timeout) }) },
      { new: true }
    );

    if (!record) {
      return res.status(404).json({ message: 'Check-out record not found' });
    }
    res.json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update check-out' });
  }
});

router.delete('/out/:voutid', async (req, res) => {
  try {
    const record = await VisitorOut.findOneAndDelete({ voutid: req.params.voutid });
    if (!record) {
      return res.status(404).json({ message: 'Check-out record not found' });
    }
    res.json({ message: 'Check-out deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete check-out' });
  }
});

export default router;
