import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize secure, server-side Gemini client if key is configured
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("Gemini API client initialized successfully on server.");
    } catch (err) {
      console.error("Failed to initialize Gemini API client:", err);
    }
  } else {
    console.warn("GEMINI_API_KEY is not defined. AI Cyber Mentor will operate in Local Autonomous Mode.");
  }

  // Streak validation endpoint
  app.post("/api/streak/verify", (req, res) => {
    try {
      const { lastStreakTime } = req.body;
      const now = new Date();
      const serverTimeStr = now.toISOString();

      if (!lastStreakTime) {
        return res.json({
          canUpdate: true,
          remainingMs: 0,
          serverTime: serverTimeStr
        });
      }

      const lastTime = new Date(lastStreakTime);
      const diffMs = now.getTime() - lastTime.getTime();
      const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

      if (isNaN(lastTime.getTime())) {
        return res.json({
          canUpdate: true,
          remainingMs: 0,
          serverTime: serverTimeStr
        });
      }

      if (diffMs >= TWENTY_FOUR_HOURS) {
        return res.json({
          canUpdate: true,
          remainingMs: 0,
          serverTime: serverTimeStr
        });
      } else {
        const remainingMs = TWENTY_FOUR_HOURS - diffMs;
        return res.json({
          canUpdate: false,
          remainingMs,
          serverTime: serverTimeStr
        });
      }
    } catch (error) {
      console.error("Error verifying streak on server:", error);
      return res.status(500).json({ error: "Internal server error during streak validation" });
    }
  });

  // AI Cyber Mentor backend proxy API
  app.post("/api/mentor", async (req, res) => {
    try {
      const { message, chatHistory, context } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message parameter is required." });
      }

      // If Gemini client is not initialized, fallback to a smart custom logic
      if (!ai) {
        return res.json({
          text: getOfflineMentorResponse(message, context),
          isOffline: true
        });
      }

      const systemInstruction = `You are the AI Cyber Mentor, an engaging and professional academic companion on the "Cyber Simulator Awareness" educational platform.
Your goals:
- Act as a Cybersecurity Tutor: Explain security concepts in simple language with practical real-world analogies. Use examples suitable for high school or undergraduate students.
- Act as a Story Assistant: Help students analyze decisions made in interactive stories, explaining cybersecurity risks, consequences, and safer alternatives.
- Act as a Quiz Assistant: Clarify quiz concepts or questions without giving away the direct answers. Use hints and scaffolding.
- Be encouraging, positive, and educational. Avoid cyber-hacker clichés or overly dramatic phrasing.
- Ensure your message is brief, legible, and directly addresses the query. Keep response text formatted beautifully in clear paragraphs.

Context about this student's performance:
- Completed Quizzes: ${context?.completedQuizzes?.join(", ") || "None yet"}
- Streak: ${context?.streakDays || 1} days
- XP Points: ${context?.xpPoints || 0} XP
- Current learning focuses: ${context?.preferences?.join(", ") || "General cyber hygiene"}`;

      // Construct messages list for generateContent
      const contentsList: any[] = [];
      
      // Map previous history if passed
      if (chatHistory && Array.isArray(chatHistory)) {
        chatHistory.slice(-10).forEach((chatMsg: any) => {
          contentsList.push({
            role: chatMsg.sender === 'student' ? 'user' : 'model',
            parts: [{ text: chatMsg.text }]
          });
        });
      }

      // Add the final user message
      contentsList.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({
        text: response.text || "I was unable to formulate a response. Please ask me another educational question.",
        isOffline: false
      });

    } catch (error: any) {
      console.error("Error invoking Gemini API:", error);
      return res.status(500).json({
        error: "AI Mentor encountered an internal processing issue.",
        fallbackText: "I am experiencing heavy server loads. Let me still help you: " + getOfflineMentorResponse(req.body.message, req.body.context),
        isOffline: true
      });
    }
  });

  // Simulated backend database for admin audit logging
  const adminAuditLogs = [
    { id: 'log-1', timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), operator: 'System Auto-Daemon', role: 'Super Admin', action: 'ROTATE_KDF_KEYS', resource: 'NIST Core GCM Crypto Suite', status: 'SUCCESS' },
    { id: 'log-2', timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), operator: 'Staff Security Officer', role: 'Admin', action: 'PUBLISH_STORY', resource: 'story_suspicious_email', status: 'SUCCESS' },
    { id: 'log-3', timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), operator: 'Root Super Administrator', role: 'Super Admin', action: 'INITIALIZE_SANDBOX', resource: 'Firewall Router Rules Lab', status: 'SUCCESS' },
    { id: 'log-4', timestamp: new Date(Date.now() - 3600500).toISOString(), operator: 'Root Super Administrator', role: 'Super Admin', action: 'UPGRADE_PERMISSIONS', resource: 'Role Assignment matrix', status: 'SUCCESS' }
  ];

  // GET route with backend RBAC role checking
  app.get("/api/admin/logs", (req, res) => {
    try {
      const userRole = req.query.role as string;
      const operatorName = req.query.operator as string;

      if (!userRole || (userRole !== "Admin" && userRole !== "Super Admin")) {
        // Backend unauthorized logs audit record attempted
        console.warn(`[UNAUTHORIZED ACCESS ATTEMPT] User "${operatorName || 'Unknown'}" with role "${userRole || 'None'}" tried fetching audit logs.`);
        return res.status(403).json({ 
          error: "Permission Denied. Access restricted to Admin or Super Admin credentials only.",
          status: "ACCESS_DENIED"
        });
      }

      return res.json({
        success: true,
        logs: adminAuditLogs
      });
    } catch (err) {
      console.error("Error serving admin audit logs:", err);
      return res.status(500).json({ error: "Internal server error fetching audit logs" });
    }
  });

  // POST route with backend RBAC role checking and action registration
  app.post("/api/admin/action", (req, res) => {
    try {
      const { role, operator, actionName, resourceName } = req.body;

      if (!role || (role !== "Admin" && role !== "Super Admin")) {
        console.warn(`[UNAUTHORIZED OPERATION ATTEMPT] Role "${role || 'None'}" attempted action "${actionName || 'N/A'}" on resource "${resourceName || 'N/A'}".`);
        
        // Log unauthorized attempt in audit trail
        const failedLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString(),
          operator: operator || 'Anonymous Cadet',
          role: role || 'Student',
          action: actionName || 'UNAUTHORIZED_ACCESS_ATTEMPT',
          resource: resourceName || 'Admin Console',
          status: 'DENIED'
        };
        adminAuditLogs.unshift(failedLog);

        return res.status(403).json({ 
          error: "Action Forbidden. Operational level has insufficient clearance.",
          status: "ACTION_FORBIDDEN"
        });
      }

      const newLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        operator: operator || 'Unknown Staff',
        role,
        action: actionName || 'GENERIC_ADMIN_ACTION',
        resource: resourceName || 'Platform Config',
        status: 'SUCCESS'
      };

      adminAuditLogs.unshift(newLog); // prepend newest logs
      console.log(`[RBAC AUDIT SUCCESS] Admin activity logged: ${newLog.action} on ${newLog.resource} by ${newLog.operator}`);

      return res.json({
        success: true,
        logged: newLog
      });
    } catch (err) {
      console.error("Error registering admin activity:", err);
      return res.status(500).json({ error: "Internal server error registering admin activity" });
    }
  });

  // Serve static assets or mount Vite in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express dev/production server running on http://0.0.0.0:${PORT}`);
  });
}

// Highly comprehensive offline/local educational responses matching cybersecurity queries
function getOfflineMentorResponse(query: string, context?: any): string {
  const norm = query.toLowerCase();

  if (norm.includes("phishing")) {
    return `### What is Phishing? (Tutor Explanation)
Phishing is a type of social engineering attack where bad actors craft deceptive communications (like emails, texts, or direct messages) designed to look like they originate from trusted entities (e.g., banks, school portals, or IT support). 

The goal is to trick you into:
1. Entering confidential login credentials.
2. Clicking a malicious URL that downloads spyware/ransomware.
3. Performing dangerous actions like wire transfers.

**Analogy:** It's like putting a fake worm on a fish hook. The worm looks tasty (urgent notice, refund claim), but once bite, you are caught on the hook. 

**Pro-Tip:** Always verify the actual email header domains rather than just the displaying sender name. Genuine entities rarely demand urgent verification of personal details via unauthenticated links.`;
  }

  if (norm.includes("password") || norm.includes("defender")) {
    return `### Strong Password Construction Guidance
Passphrases are vastly superior to short, complex passwords! When building a password:
1. **Length is King:** A password of 16-20 characters is exponentially harder to brute-force than an 8-character password.
2. **Use Multiword Passphrases:** Choose four random, unrelated words (e.g., \`Forest-Teapot-Wrench-Battery\`). This makes guessing extremely slow for bots while remaining highly memorable for you.
3. **Entropy:** Adding symbols (\`!\`, \`@\`, \`#\`) and numbers increases entropy layers, blocking state-of-the-art automated cryptographic dictionary attacks.

Would you like to try our "Password Defender" game in the Interactive Games section to put this into practice?`;
  }

  if (norm.includes("malware") || norm.includes("spread")) {
    return `### How Malware Spreads (Tutor Tutorial)
Malware (Malicious Software) relies on entry vectors to compromise systems:
1. **Drive-by Downloads:** Unpatched web browsers visiting infected or hijacked web domains automatically download payloads in the background without authorization.
2. **Email Malicious Attachments:** PDF, Zip, or Microsoft Office documents containing loaded macro scripts execute as soon as the bait email file is opened.
3. **Software Vulnerabilities:** Worms scan IP grids for unpatched ports (such as SMB or RDP) and replicate themselves automatically across networking segments.

**Defense Tip:** Regularly update your operating system security patches to prevent automatic exploit vectors!`;
  }

  if (norm.includes("incorrect") || norm.includes("story") || norm.includes("choice")) {
    return `### Decision Correction Analysis (Story Mode)
In story simulation scenarios, critical errors often occur when we prioritize convenience or emotional pressure over compliance standards. 
For example, plugging in an unknown USB drive found in a public lobby introduces an instant "BadUSB" firmware exploit. Similarly, disabling local endpoint firewall controls to fix a minor network lag opens accessible shell services to outside scanners.

When making decision matrices:
1. **Zero Trust:** Verification must precede trust.
2. **Least Privilege:** Services should operate with the lowest privilege parameters to constrain damage in case of a threat compromise.`;
  }

  if (norm.includes("quiz") || norm.includes("question") || norm.includes("help")) {
    return `### Quiz Concepts Explanator (Scaffolding Helper)
When reviewing quiz concepts:
- **Asymmetric Encryption (RSA, ECC):** This method utilizes *two* cryptographic keys: a Public key (openly distributed to encrypt data) and a Private key (strictly private to decrypt). The mathematical relationship makes it extremely computationally difficult to compute the private key from the public key, enabling secure keyless handshakes.
- **Symmetric Encryption (AES):** Uses the *same* pre-shared key for encryption and decryption. This is very fast but introduces the challenge of secretly transferring the key to the other party beforehand.
- **Stateful Firewalls:** Unlike packet-filtering lists that only inspect single packets, stateful firewalls track the ongoing *state* of connection sessions. If a package arrives pretending to be an answer flow but no matching outbound request exists, it is instantly blocked.`;
  }

  // Recommendation builder
  if (norm.includes("recommend") || norm.includes("progress") || norm.includes("weaker")) {
    const preferencesList = context?.preferences?.join(", ") || "General Security Practices";
    return `### Personalized Learning Assessment

After analyzing your current simulator records (+${context?.xpPoints || 150} XP points accumulated):
1. **Recommended Skill Exercise:** Play **Spot the Phishing Attack** in the Interactive Games section. It will directly strengthen your digital verification indicators.
2. **Academic Focus:** Try the **Password Defender** to understand security entropy values. 
3. **Target Companion Reading:** Review asymmetric cryptographic rules to solidify your key infrastructure concepts.

Your selected learning tracks focus on: **${preferencesList}**. Excellent focus! Continue maintaining your daily streak.`;
  }

  return `### AI Cyber Mentor Guidance
Welcome back. I am analyzing your academic cyber simulator progress. 

To help you learn securely, here are quick guide topics you can ask me:
1. "Define the principles behind **Phishing Detection** and phishing identifiers."
2. "How do I secure an enterprise system against **threat intrusion vectors**?"
3. "Provide hints and mathematical explanations for active **Asymmetric Cryptography** quiz challenges."
4. "Analyze my profile progress and give me **Personalized Learning Recommendations**."

What specific concept or active scenario choice would you like to review?`;
}

startServer();
