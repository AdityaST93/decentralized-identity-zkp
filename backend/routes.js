import { Router } from "express";
import * as svc from "./services.js";

const router = Router();

router.post("/did", (req, res) => {
  const { address, name } = req.body;
  if (!address || !name) return res.status(400).json({ error: "address and name required" });
  res.json(svc.createDID(address, name));
});

router.post("/credential", (req, res) => {
  const { address, age } = req.body;
  if (!address || age == null) return res.status(400).json({ error: "address and age required" });
  res.json(svc.issueCredential(address, age));
});

router.post("/proof/generate", async (req, res) => {
  try {
    const { age } = req.body;
    if (age == null) return res.status(400).json({ error: "age required" });
    res.json(await svc.generateProof(age));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post("/proof/verify", async (req, res) => {
  try {
    res.json(await svc.verifyProof(req.body));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
