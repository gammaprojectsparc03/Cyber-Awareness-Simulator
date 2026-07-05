import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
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
  MessageSquare,
  Sparkles,
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  Maximize,
  Minimize,
  Subtitles,
  Activity,
  Check,
  AlertCircle,
  Smartphone,
  Mail,
  Compass,
  Tv,
  Eye,
  ArrowUpRight,
  ShieldAlert,
  Sliders,
  Sparkle
} from 'lucide-react';
import { SimulatedUser } from '../types';

// Story types representing our high-fidelity dynamic video scenarios
interface VideoCaption {
  time: number; // in seconds
  text: string;
}

interface VisualFrameState {
  type: 'email' | 'whatsapp' | 'instagram' | 'hotel-call' | 'wifi-list' | 'ssl-warning';
  title: string;
  data: any;
}

interface VideoChoice {
  text: string;
  isCorrect: boolean;
  feedback: string;
  consequence: string;
  consequenceVisual: {
    type: 'hacked_alert' | 'secure_shield' | 'risk_log';
    title: string;
    details: string;
  };
  explanation: {
    title: string;
    bullets: string[];
    tip: string;
  };
}

interface VideoChapter {
  id: string;
  chapterTitle: string;
  triggerTime: number; // trigger decision overlay when playhead reaches this second
  narrativeText: string;
  visualSetup: VisualFrameState;
  choices: VideoChoice[];
}

interface CybersecurityEpisode {
  id: string;
  title: string;
  category: 'Phishing Awareness' | 'Scam Awareness' | 'Privacy Protection' | 'Network Security';
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xpReward: number;
  description: string;
  thumbnailGradient: string; // Tailwind gradient classes
  learningObjective: string;
  skillsImproved: string[];
  chapters: VideoChapter[];
}

interface StorytellingEngineProps {
  user: SimulatedUser;
  onUpdateUser: (updatedStats: Partial<SimulatedUser>) => void;
  completedStories: string[];
  setCompletedStories: React.Dispatch<React.SetStateAction<string[]>>;
}

// Highly descriptive, visual state scenario database
const EPISODES_DATABASE: CybersecurityEpisode[] = [
  {
    id: 'story_suspicious_email',
    title: 'The Suspicious Email',
    category: 'Phishing Awareness',
    duration: '4:15',
    difficulty: 'Easy',
    xpReward: 200,
    description: 'An urgent official-looking email lands in your college inbox claiming a ₹50,000 cash prize. Spot psychological pressure triggers and verify sender signatures.',
    thumbnailGradient: 'from-blue-600 to-indigo-700',
    learningObjective: 'Learn to recognize urgency manipulation, analyze raw sender headers, and avoid fraudulent identity harvesting forms.',
    skillsImproved: ['Phishing Detection', 'Domain Auditing', 'Credential Safety'],
    chapters: [
      {
        id: 'email_chapter_1',
        chapterTitle: 'Spotting the Urgent Hook',
        triggerTime: 12,
        narrativeText: 'You are studying for exams when an urgent ping sounds. It claims you won ₹50,000 but sets a strict 12-hour expiration window or the slot will transfer.',
        visualSetup: {
          type: 'email',
          title: 'College Webmail — Inbox View',
          data: {
            sender: 'college-awards-dept@gmail.com',
            senderDisplay: 'Academic Rewards Office',
            subject: 'URGENT: ₹50,000 Academic Excellence Prize Awarded!',
            recipient: 'student_portal@collegemail.edu.in',
            time: 'Just now (Urgent Flagged)',
            urgentHours: 12,
            hasAttachment: false
          }
        },
        choices: [
          {
            text: 'Launch the portal link immediately to claim your grant before expiration.',
            isCorrect: false,
            feedback: 'You reacted under artificial pressure! The link opened a replica of your college gateway, but with a highly suspicious non-academic web address.',
            consequence: 'By clicking immediately, you let social engineering override your caution. Urgent deadlines are classic traps to trigger quick panic responses.',
            consequenceVisual: {
              type: 'hacked_alert',
              title: 'SYSTEM SECURITY ALERT',
              details: 'Redirected to suspicious external DNS server: college-grants.tk/login. Session logged by remote tracking scripts.'
            },
            explanation: {
              title: 'Urgency & Pressure Heuristics',
              bullets: [
                'Legitimate financial awards do not expire inside short panic windows (e.g., 12 hours).',
                'Scammers create false scarcity to bypass your critical domain analysis.',
                'Never let countdown timers force immediate action on incoming links.'
              ],
              tip: 'Take a deep breath. A real administrative grant will always remain valid over standard business weeks.'
            }
          },
          {
            text: 'Examine the sender web domain closely and hover link structures to inspect destinations.',
            isCorrect: true,
            feedback: 'Masterful caution! You noticed the sender address is "college-awards-dept@gmail.com" instead of an official college domain like ".edu" or ".ac.in".',
            consequence: 'Bypassing visual styling and auditing raw headers blocks phishers. Genuine university awards never originate from free personal Gmail accounts.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'HEADER SECURITY LEVEL: STABLE',
              details: 'Incoming sender verified as consumer gmail block. Threat isolated before network payload initialization.'
            },
            explanation: {
              title: 'Sender Domain Integrity',
              bullets: [
                'Always verify the physical domain suffix of the sender email (the part after @).',
                'Be skeptical of names like "University Admin" that mask a standard @gmail.com or @yahoo.com suffix.',
                'Hover links to preview the actual target URL without executing the click.'
              ],
              tip: 'Always ignore the primary display name and read the underlying email address domain carefully.'
            }
          }
        ]
      },
      {
        id: 'email_chapter_2',
        chapterTitle: 'The Harvesting Form Verification',
        triggerTime: 25,
        narrativeText: 'You load the website portal under secure diagnostic isolation. The layout mirrors your university login, requesting Student ID and email passwords.',
        visualSetup: {
          type: 'ssl-warning',
          title: 'SSL Gateway Inspection Block',
          data: {
            url: 'http://university-excellence-rewards.ml/login-verify-endpoint',
            isHttps: false,
            warningCode: 'INSECURE_DESTINATION_PORTAL',
            formFields: ['Student Roll Number', 'Academic Portal Password', 'UPI Bank ID']
          }
        },
        choices: [
          {
            text: 'Submit portal details to authenticate your profile and authorize the direct cash credit.',
            isCorrect: false,
            feedback: 'Total credential exposure! Your secret academic login key has been captured by an external script database.',
            consequence: 'Cybercriminals design precise clones of your login systems. Submitting passwords on external sites immediately compromises your entire college account network.',
            consequenceVisual: {
              type: 'risk_log',
              title: 'CREDENTIAL EXTRACTION SUCCESS',
              details: 'Username: student_admin_99 // Password hash logged and forwarded to threat host IP: 142.18.91.50.'
            },
            explanation: {
              title: 'Credential Harvesting Portals',
              bullets: [
                'Any portal that easily copies styling can look completely official in minutes.',
                'The absolute source of truth is the URL address domain, not logos or colors.',
                'Never input credentials on sites requested via unsolicited link streams.'
              ],
              tip: 'When prompted to log in, manually navigate to the official university bookmarks instead of using mail links.'
            }
          },
          {
            text: 'Inspect the address bar domain spelling and verify the HTTPS encryption status.',
            isCorrect: true,
            feedback: 'Outstanding inspection! You noticed the URL is hosted on "university-excellence-rewards.ml" using insecure, unencrypted HTTP.',
            consequence: 'You recognized a classic spoofed server. Genuine university sites utilize official encrypted HTTPS networks and authentic organizational prefixes.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'SPOOFED DOMAIN DETECTED',
              details: 'Identified malicious TLD suffix (.ml). Safe browser state remains green. No payload submitted.'
            },
            explanation: {
              title: 'Domain Verification Checklist',
              bullets: [
                'Look for subtle spelling variances (e.g., "universtiy" instead of "university").',
                'Be highly suspicious of unfamiliar Top-Level Domains (TLDs) like .ml, .cf, .tk, or .gq.',
                'Verify the presence of a valid HTTPS pad lock, though remember phishers can sometimes get SSL seals too.'
              ],
              tip: 'A genuine academic system in India always utilizes secure, registered ".edu.in" or ".ac.in" root addresses.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'story_fake_scholarship',
    title: 'The Fake Scholarship Scam',
    category: 'Scam Awareness',
    duration: '5:30',
    difficulty: 'Medium',
    xpReward: 200,
    description: 'A viral WhatsApp alert claims a government division is granting laptops and ₹25,000 cash. Learn to authenticate legal benefits and avoid fee traps.',
    thumbnailGradient: 'from-purple-650 to-pink-700',
    learningObjective: 'Expose structural components of cash reward scams, evaluate domain extensions, and understand validation fee schemes.',
    skillsImproved: ['Benefit Authentication', 'Financial Scam Avoidance', 'Aadhaar Privacy Protection'],
    chapters: [
      {
        id: 'scam_chapter_1',
        chapterTitle: 'The Viral WhatsApp Forward',
        triggerTime: 15,
        narrativeText: 'An active study circle forwards a government announcement: "Ministry of Education Relief laptop scheme. Only 47 spots remaining. Register at gov-student-relief-portal.com".',
        visualSetup: {
          type: 'whatsapp',
          title: 'WhatsApp Group Chat Screen',
          data: {
            sender: 'Study Group Group Lead',
            message: '🚨 Laptops + ₹25,000 granted for exams study! 47 slots left tonight. Fill the form now!',
            link: 'gov-student-relief-portal.com',
            forwardedLabel: 'Forwarded many times'
          }
        },
        choices: [
          {
            text: 'Engage the link quickly to secure a laptops position before other candidates register.',
            isCorrect: false,
            feedback: 'You acted on peer-driven urgency! The redirect takes you to a chaotic blog page filled with banner ads and strange redirect popups.',
            consequence: 'Scammers utilize artificial scarcity keywords ("only 47 slots left") to provoke immediate engagement without rational validation checks.',
            consequenceVisual: {
              type: 'hacked_alert',
              title: 'URGENT SCARCITY MANIPULATION',
              details: 'Engaged active banner tracking. Session routed through double-step monetization advertisement loops.'
            },
            explanation: {
              title: 'Social Group Engineering',
              bullets: [
                'Scammers write viral messages that abuse user-trusted peers to multiply the speed of spread.',
                'Just because a classmate or grandparent forwarded a message does not guarantee its security.',
                'Real social benefits are structured via static official portals, never arbitrary countdown pools.'
              ],
              tip: 'Treat any digital message marked as "Forwarded many times" with high cybersecurity skepticism.'
            }
          },
          {
            text: 'Perform an independent check on google for official National Scholarship announcements.',
            isCorrect: true,
            feedback: 'Pristine investigation! You discovered the Ministry of Education website contains active warnings debunking this exact viral laptop forward.',
            consequence: 'By verifying official channels via neutral search, you bypass viral traps. Real national relief schemes are logged exclusively in formal government directories.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'INDEPENDENT RESEARCH SUCCESS',
              details: 'Cross-validated message signature. Official response confirmed: NO laptop program exists.'
            },
            explanation: {
              title: 'Verifying with Primary Sources',
              bullets: [
                'Official Indian Government web addresses must terminate in a secure ".gov.in" or ".nic.in" domain.',
                'Commercial domains (.com, .org, or custom landing hosts) are easily purchased by anyone.',
                'Cross-reference aid alerts on the verified Ministry homepage before entering personal profiles.'
              ],
              tip: 'Government relief actions are never hosted on ad-supported .com landing pages.'
            }
          }
        ]
      },
      {
        id: 'scam_chapter_2',
        chapterTitle: 'The Refundable Verification Payment',
        triggerTime: 30,
        narrativeText: 'You load the relief page, displaying high-resolution state crests. It requests your Aadhaar ID and adds: "To dispatch the allowance, a verification deposit of ₹499 is required".',
        visualSetup: {
          type: 'ssl-warning',
          title: 'Relief Portal Form Core',
          data: {
            url: 'http://gov-student-relief-portal.com/register/upi-verify',
            isHttps: true,
            warningCode: 'ADVANCE_FEE_DEMAND',
            formFields: ['Full Aadhaar Digital Number', 'UPI Account Route', 'Validation Fee Payment of ₹499']
          }
        },
        choices: [
          {
            text: 'Submit Aadhaar PDF and wire the ₹499 fee to confirm your enrollment.',
            isCorrect: false,
            feedback: 'Financial loss! Scammers harvested the payment and took your Aadhaar details. No laptop arrives.',
            consequence: 'This is an "advance-fee" scam. Threat actors charge minor fees across thousands of students, generating huge fraudulent volume.',
            consequenceVisual: {
              type: 'risk_log',
              title: 'UPI TRANSACTION LOG RECORDED',
              details: 'Dispatched ₹499. UPI destination: private-wallet-99371@merchant. Aadhaar file logged.'
            },
            explanation: {
              title: 'Advance-Fee Financial Schemes',
              bullets: [
                'Genuine government programs never demand upfront administrative or validation deposits.',
                'Scanners use nominal fees (₹200 - ₹500) because they fly under standard banking fraud thresholds.',
                'Never upload national IDs (Aadhaar/PAN) to unverified private application pages.'
              ],
              tip: 'The moment any aid scheme demands cash to "validate" incoming support, walk away immediately.'
            }
          },
          {
            text: 'Exit the window immediately and submit a report containing the fraudulent UPI ID.',
            isCorrect: true,
            feedback: 'Exceptional intuition! You rejected upfront fee demands and protected your national identifiers.',
            consequence: 'By closing the form, you locked out scammers from both your identity files and your bank accounts.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'SCAM FLOW TERMINATED',
              details: 'Aadhaar card kept confidential. Fraudulent merchant registry flagged to cyber crime cell.'
            },
            explanation: {
              title: 'Advance-Fee Scam Indicators',
              bullets: [
                'State scholarship systems route allocations directly via Direct Benefit Transfer (DBT) to registered banks.',
                'No bank verification requires you to pay money first to receive a larger credit.',
                'Keep your Aadhaar credentials private to eliminate remote identity duplication risk.'
              ],
              tip: 'An authentic benefit always sends funds straight to your checked account, with ₹0 application fees.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'story_social_oversharing',
    title: 'Social Media Oversharing',
    category: 'Privacy Protection',
    duration: '4:50',
    difficulty: 'Medium',
    xpReward: 200,
    description: 'Thrilled about representing your department at a Munich conference, you post flights details on Instagram. Safeguard codes from target-rich social harvesting.',
    thumbnailGradient: 'from-amber-500 to-orange-650',
    learningObjective: 'Expose risks of physical document barcode leaks, recognize hotels social vishing, and lock down geographic coordinates.',
    skillsImproved: ['Data Leak Isolation', 'Social Engineering Shield', 'Travel Document Privacy'],
    chapters: [
      {
        id: 'oversharing_chapter_1',
        chapterTitle: 'The Boarding Pass Ticket Leak',
        triggerTime: 14,
        narrativeText: 'While waiting at terminal departures, you upload a picture of your physical boarding ticket to Instagram with full name, flight route, and PNR visible.',
        visualSetup: {
          type: 'instagram',
          title: 'Instagram Social Media Post Frame',
          data: {
            username: 'tech_traveler_2026',
            location: 'International Airport Terminal',
            caption: 'Blessed to speak at Munich! Germany here I come! PNR: K9J2XL ✈️🇩🇪',
            boardingPassDetails: {
              passengerName: 'ROHIT SHARMA',
              flight: 'LH763',
              seat: '24D',
              barcodeVisible: true,
              pnr: 'K9J2XL'
            }
          }
        },
        choices: [
          {
            text: 'Keep the post online. It is just an image of a ticket and contains no direct bank details.',
            isCorrect: false,
            feedback: 'Crucial security lapse! Remote spectators can use your last name and visible PNR code to access your airline account.',
            consequence: 'By exposing reservation keys on a public feed, you invite travel cancellation, seat changes, or theft of frequent flyer balances.',
            consequenceVisual: {
              type: 'risk_log',
              title: 'RESERVATION SESSION HIJACKED',
              details: 'PNR validated on German Air database login interface. Checked baggage plans and passenger metadata harvested.'
            },
            explanation: {
              title: 'Barcode & PNR Vulnerabilities',
              bullets: [
                'Your Passenger Name Record (PNR) code is a direct administrative password for your airline portal.',
                'The printed barcodes on boarding tickets carry unencrypted details about phone numbers and passports.',
                'Attackers monitor popular geographic hashtags to extract PNR codes from traveler photos.'
              ],
              tip: 'Only celebrate travel with scenic landscape images of the airfield, keeping tickets inside pockets.'
            }
          },
          {
            text: 'Delete the upload immediately, replacing it with a safe view out of the departures terminal glass.',
            isCorrect: true,
            feedback: 'Brilliant pivot! You recognized boarding codes are high-value target assets that must stay completely offline.',
            consequence: 'You closed the threat window before automated credential scrapers logged your flight files.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'TRAVEL ASSET SHIELDED',
              details: 'Boarding coupon deleted from public indexing. Flight data access rights restricted.'
            },
            explanation: {
              title: 'Securing Travel Footprints',
              bullets: [
                'Never post high-resolution photos of government identification, luggage tags, or booking confirmation screens.',
                'Digital scanners can decrypt standard Aztec and QR barcodes from compressed social images.',
                'Share group photos after completing the journey to limit real-time tracking.'
              ],
              tip: 'Treat PNR codes and transit tickets exactly like cash PINs. Cleanly restrict them from the camera lens.'
            }
          }
        ]
      },
      {
        id: 'oversharing_chapter_2',
        chapterTitle: 'The Hotel Room Billing Scam',
        triggerTime: 28,
        narrativeText: 'You check into Munich. An hour after tagging the hotel on social media, your room intercom rings. The receptionist demands card details over visa errors.',
        visualSetup: {
          type: 'hotel-call',
          title: 'Hotel In-Room Telephony Dialog',
          data: {
            incomingCaller: 'Lobby desk / Administrative extension',
            claim: 'Direct room billing system error showing authorization limits.',
            demands: '16-digit credit card number + CVV backup immediately over phone.'
          }
        },
        choices: [
          {
            text: 'Provide card details immediately to bypass room eviction and stay safe.',
            isCorrect: false,
            feedback: 'Financial theft! Scammers called from outside lines after monitoring your hotel check-in tag on public feeds.',
            consequence: 'You fell for a "vishing" fraud. Scam groups track solo traveling tags, call hotels, guess room lines, and impersonate lobby personnel.',
            consequenceVisual: {
              type: 'risk_log',
              title: 'CREDIT CARD CVV EXFILTRATED',
              details: 'Card details transmitted via unsecured VoIP audio channel. Fraudulent activity reported on European server nodes.'
            },
            explanation: {
              title: 'Social Media Vishing Scams',
              bullets: [
                'Sharing specific real-time coordinate tags tells scammers exactly which room or resort to target.',
                'Scammers assume high institutional trust when calling using local in-house hotel intercom loops.',
                'A genuine resort front desk will never ask you to read out card details or security CVV codes by phone.'
              ],
              tip: 'If requested to authorize card details, walk to the physical lobby with the card in your hand.'
            }
          },
          {
            text: 'Decline the telephone request, terminate the call, and walk down to the physical front desk lobby to confirm.',
            isCorrect: true,
            feedback: 'Astonishing tactical caution! The desk clerk coordinates confirmation: they never called, and your card bill is completely settled.',
            consequence: 'By insisting on in-person verification, you totally neutralised the telephone impersonation trap.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'VISHING ATTEMPT ISOLATED',
              details: 'Suspected hacker call reported to hotel administration unit. Room access keys preserved.'
            },
            explanation: {
              title: 'In-Person Authentication',
              bullets: [
                'Never trust active callers who ask for financial validation over phone lines.',
                'Vishing scammers weaponize high-stress scenarios (e.g. "room lockout in 15 minutes") to disrupt logical thought.',
                'Always coordinate administrative adjustments at the physical counter of the front desk.'
              ],
              tip: 'Decline phone transactions. The resort desk has your physical key and requires no remote card readings.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'story_public_wifi',
    title: 'Public Wi-Fi Attack',
    category: 'Network Security',
    duration: '5:00',
    difficulty: 'Hard',
    xpReward: 300,
    description: 'You need to send an assignment at a busy railway station. Navigate rogue hotspots, ignore false networks, and evaluate SSL warning overrides.',
    thumbnailGradient: 'from-emerald-600 to-teal-700',
    learningObjective: 'Analyze "Evil Twin" connection vectors, evaluate browser SSL certificate warnings, and defend credentials on open public networks.',
    skillsImproved: ['Network Traffic Analysis', 'SSL Certificate Audit', 'Man-in-the-Middle Defense'],
    chapters: [
      {
        id: 'wifi_chapter_1',
        chapterTitle: 'SSID Selection Dilemma',
        triggerTime: 16,
        narrativeText: 'You arrive at a central terminal with 1 hour before file submission. Cellular data is down. The Wi-Fi list displays multiple open networks.',
        visualSetup: {
          type: 'wifi-list',
          title: 'System Network Manager SSID Panel',
          data: {
            posterInstructions: 'Secure SSID: Railway_Secure_Portal_Verified // Password in terminal kiosk.',
            foundSsids: [
              { name: 'Free_Gov_Railway_HighSpeed_WiFi_5G', secure: false, strength: 'Excellent' },
              { name: 'Railway_Secure_Portal_Verified', secure: true, strength: 'Good' },
              { name: 'X_AIRPORT_FREE_INTERNET', secure: false, strength: 'Low' }
            ]
          }
        },
        choices: [
          {
            text: 'Join "Free_Gov_Railway_HighSpeed_WiFi_5G" because it is open and has maximum signal reach.',
            isCorrect: false,
            feedback: 'Rogue access point connection! An attacker operating nearby intercepts every digital packet you dispatch.',
            consequence: 'You entered an "Evil Twin" capture trap. Rogue systems mirror trusted names to act as the primary routing path for sniffed passwords.',
            consequenceVisual: {
              type: 'hacked_alert',
              title: 'ROGUE GATEWAY HIJACK',
              details: 'Device registered to hacker access point. Network logs harvesting active DNS queries.'
            },
            explanation: {
              title: 'Evil Twin Interconnections',
              bullets: [
                'Rogue hotspots operate using open, credential-free SSIDs to attract desperate victims.',
                'Hackers can easily broadcast any network name they want, with names mimicking local civic transit.',
                'Verify security credentials against official physical signage before hitting connect.'
              ],
              tip: 'If an open network setup seems unusually simple and bypasses proper login gateways, avoid it.'
            }
          },
          {
            text: 'Connect to "Railway_Secure_Portal_Verified" following the physical poster guidelines.',
            isCorrect: true,
            feedback: 'Flawless execution! By using official poster guidelines, you bypass rogue access points.',
            consequence: 'You joined a network that utilizes formal encryption standards and standard login portals.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'SECURED NETWORK ROUTING',
              details: 'Device linked to authorized station gateway. Session encrypted from local host to routers.'
            },
            explanation: {
              title: 'Validating Public Gateways',
              bullets: [
                'Always prioritize public hotspots that require secure authentication or dynamic passcodes.',
                'Verify network configurations with terminal personnel or physical transit billboards.',
                'Avoid connections that claim to provide free unlimited access without a primary gateway login screen.'
              ],
              tip: 'The extra 30 seconds spent validating physical posters guarantees you are targeting the genuine network.'
            }
          }
        ]
      },
      {
        id: 'wifi_chapter_2',
        chapterTitle: 'The SSL Certificate Intercept',
        triggerTime: 32,
        narrativeText: 'While connected to the network, you load your academic login. A large warning banner claims: "Your connection is not private (NET::ERR_CERT_AUTHORITY_INVALID)".',
        visualSetup: {
          type: 'ssl-warning',
          title: 'Browser Certificate Warning Panel',
          data: {
            url: 'https://credentials.collegestudent.edu.in',
            isHttps: true,
            warningCode: 'NET::ERR_CERT_AUTHORITY_INVALID',
            formFields: []
          }
        },
        choices: [
          {
            text: 'Click "Advanced" and then click "Proceed anyway" to submit your file in time.',
            isCorrect: false,
            feedback: 'Total credential exfiltration! An intercepting proxy has successfully decrypted your secure account passwords.',
            consequence: 'You accepted root hijacking. Proceeding past valid SSL warning signals overrides critical protective frameworks and exposes details to sniffing nodes.',
            consequenceVisual: {
              type: 'risk_log',
              title: 'MITM TRANSACTION COMPLETE',
              details: 'SSL protection bypassed. Credentials transferred via hostile proxy routing server.'
            },
            explanation: {
              title: 'Evaluating SSL Warnings',
              bullets: [
                'An SSL mismatch warning is a critical sign of a potential Man-in-the-Middle (MITM) trap.',
                'It signals that a rogue router is presenting its own fake security seal to decrypt your logins.',
                'Never proceed past authority warning screens while connected to external public networks.'
              ],
              tip: 'If a site displays secure locks at home but red warnings at transit points, the network is unsafe.'
            }
          },
          {
            text: 'Disconnect from the Wi-Fi immediately, transition to mobile data hotspot, and audit your access.',
            isCorrect: true,
            feedback: 'Absolute masterclass defense! You spotted an active Man-in-the-Middle attack vector on the public airwaves.',
            consequence: 'By severing the network connection, you blocked intercepting proxies from harvesting your student assets.',
            consequenceVisual: {
              type: 'secure_shield',
              title: 'MITM SNIFFING BLOCKED',
              details: 'Host system disconnected from hostile network gateway. Private mobile data link activated.'
            },
            explanation: {
              title: 'Man-in-the-Middle Interception',
              bullets: [
                'Rogue nodes attempt to forge certificates to inspect encrypted data flows going to secure banking.',
                'Your browser acts as a solid shield by alerting you to invalid certificates.',
                'The safest procedure is to fall back to a secure personal cellular connection.'
              ],
              tip: 'Treat SSL Warning indicators as red warning lights. Never click past them to access personal logins.'
            }
          }
        ]
      }
    ]
  }
];

// A clean, state-safe HTML5 and Web Audio synthesizer for background music and SFX
class AmbientCyberSynth {
  private ctx: AudioContext | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private mainVolume: GainNode | null = null;
  private isPlaying = false;
  public enabled = true;
  public sfxEnabled = true;

  constructor() {}

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.mainVolume = this.ctx.createGain();
      this.mainVolume.gain.setValueAtTime(0.04, this.ctx.currentTime); // subtle low background volume

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(260, this.ctx.currentTime);

      this.mainVolume.connect(this.ctx.destination);
      this.filter.connect(this.mainVolume);
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  startDrone() {
    if (!this.enabled) return;
    if (this.isPlaying) return;
    this.init();
    if (!this.ctx || !this.filter) return;

    try {
      this.osc1 = this.ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc1.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note - deep sub bass

      this.osc2 = this.ctx.createOscillator();
      this.osc2.type = 'sine';
      this.osc2.frequency.setValueAtTime(110.2, this.ctx.currentTime); // detuned octave drone

      this.osc1.connect(this.filter);
      this.osc2.connect(this.filter);

      this.osc1.start();
      this.osc2.start();
      this.isPlaying = true;
    } catch (e) {
      console.warn("Unable to start drone", e);
    }
  }

  stopDrone() {
    if (!this.isPlaying) return;
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      this.osc1 = null;
      this.osc2 = null;
      this.isPlaying = false;
    } catch (e) {}
  }

  playAlertTone() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.6);
      
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.65);
    } catch (e) {}
  }

  playSuccessChime() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // Beautiful C major arpeggio
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        
        gain.gain.setValueAtTime(0.05, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.001, now + idx * 0.1 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.35);
      });
    } catch (e) {}
  }

  playVulnerabilityDefound() {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(60, now + 0.7);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.7);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(now + 0.75);
    } catch (e) {}
  }
}

export default function StorytellingEngine({ 
  user, 
  onUpdateUser, 
  completedStories, 
  setCompletedStories 
}: StorytellingEngineProps) {
  
  // --- STATE ENGINES ---
  const [activeEpisodeId, setActiveEpisodeId] = useState<string | null>(null);
  
  // Video Player state simulation
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0); // in simulated seconds
  const [maxUnlockedTime, setMaxUnlockedTime] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(1); // 1x, 1.5x, 2x
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);

  // Audio Toggle Settings
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(true);
  const [isSfxEnabled, setIsSfxEnabled] = useState<boolean>(true);
  const [isVoiceoverEnabled, setIsVoiceoverEnabled] = useState<boolean>(true);
  
  // Interaction and path branching tracking
  const [playerState, setPlayerState] = useState<'intro' | 'decision' | 'consequence' | 'takeaway'>('intro');
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [episodeRoute, setEpisodeRoute] = useState<{ chapterTitle: string; selectedChoice: VideoChoice }[]>([]);
  const [isEpisodeCompleted, setIsEpisodeCompleted] = useState<boolean>(false);
  const [finalScoreSummary, setFinalScoreSummary] = useState<{ correctCount: number; maxCount: number; xpGranted: number } | null>(null);
  
  // Search and Filter controls for Catalog
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  // Full Screen State
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Interactive wave state
  const [equalizerBars, setEqualizerBars] = useState<number[]>([40, 60, 45, 75, 50, 65, 35, 70, 50]);

  // Ref to hold simulation clock and audio synthesizer
  const playheadIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const synthRef = useRef<AmbientCyberSynth>(new AmbientCyberSynth());

  // Synchronous fullscreen listeners for HTML5 native fullscreen events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    const el = document.getElementById('cyber_cinema_screen');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {
        setIsFullscreen(true);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(() => {
        setIsFullscreen(false);
      });
    }
  };

  const activeEpisode = EPISODES_DATABASE.find(ep => ep.id === activeEpisodeId);
  
  // Max duration of current scene sequence - 40s per chapter to simulate footage
  const CHAPTER_DURATION = 40; 

  const activeChapterIndex = Math.min(
    Math.floor(currentTime / CHAPTER_DURATION),
    (activeEpisode?.chapters.length || 1) - 1
  );
  const activeChapter = activeEpisode?.chapters[activeChapterIndex];

  // Configure synths
  useEffect(() => {
    synthRef.current.enabled = isMusicEnabled && !isMuted;
    synthRef.current.sfxEnabled = isSfxEnabled && !isMuted;
    if (isPlaying && playerState === 'intro') {
      synthRef.current.startDrone();
    } else {
      synthRef.current.stopDrone();
    }
  }, [isMusicEnabled, isSfxEnabled, isMuted, isPlaying, playerState]);

  // Clean stop on unmount
  useEffect(() => {
    return () => {
      synthRef.current.stopDrone();
    };
  }, []);

  // Voiceover helper
  const speakText = (text: string) => {
    if (!isVoiceoverEnabled || isMuted) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.05;
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis warning:", e);
    }
  };

  // Synchronized Voiceover Triggers
  useEffect(() => {
    if (!activeEpisode) return;
    if (playerState === 'intro' && isPlaying) {
      const currentChapter = activeEpisode.chapters[activeChapterIndex];
      if (currentChapter) {
        speakText(currentChapter.narrativeText);
      }
    } else if (playerState === 'decision') {
      speakText("Critical Choicepoint reached. Analyze choices to advance scenario safely.");
    } else if (playerState === 'consequence' && selectedChoiceIndex !== null) {
      const fb = activeEpisode.chapters[activeChapterIndex]?.choices[selectedChoiceIndex]?.feedback;
      if (fb) speakText(fb);
    } else if (playerState === 'takeaway' && selectedChoiceIndex !== null) {
      const title = activeEpisode.chapters[activeChapterIndex]?.choices[selectedChoiceIndex]?.explanation.title;
      if (title) speakText(`Keep this in mind: ${title}`);
    }
  }, [activeChapterIndex, playerState, isPlaying, selectedChoiceIndex, activeEpisodeId, isVoiceoverEnabled, isMuted]);

  // Dynamic animation loop for the audio equalizer wave when video plays
  useEffect(() => {
    let animationId: NodeJS.Timeout;
    if (isPlaying && playerState === 'intro') {
      animationId = setInterval(() => {
        setEqualizerBars(prev => prev.map(() => Math.floor(Math.random() * 55) + 20));
      }, 150);
    } else {
      setEqualizerBars([20, 20, 20, 20, 20, 20, 20, 20, 20]);
    }
    return () => clearInterval(animationId);
  }, [isPlaying, playerState]);

  // Simulated Player clock interval ticker with continuous playhead rules
  useEffect(() => {
    if (isPlaying) {
      playheadIntervalRef.current = setInterval(() => {
        setCurrentTime(prevTime => {
          const nextTime = +(prevTime + 0.5 * playSpeed).toFixed(1);
          
          const currentChapterIdx = Math.min(
            Math.floor(nextTime / CHAPTER_DURATION),
            (activeEpisode?.chapters.length || 1) - 1
          );
          const currentChapter = activeEpisode?.chapters[currentChapterIdx];
          const localChapterTime = nextTime - currentChapterIdx * CHAPTER_DURATION;

          // Check if we hit the active chapter's decision trigger timestamp
          if (currentChapter && playerState === 'intro' && localChapterTime >= currentChapter.triggerTime) {
            setIsPlaying(false);
            setPlayerState('decision');
            synthRef.current.playAlertTone();
            return +(currentChapterIdx * CHAPTER_DURATION + currentChapter.triggerTime).toFixed(1);
          }

          // Lock if we exceed completed unlocks
          if (nextTime >= maxUnlockedTime) {
            setIsPlaying(false);
            return maxUnlockedTime;
          }

          return nextTime;
        });
      }, 500);
    } else {
      if (playheadIntervalRef.current) {
        clearInterval(playheadIntervalRef.current);
      }
    }

    return () => {
      if (playheadIntervalRef.current) {
        clearInterval(playheadIntervalRef.current);
      }
    };
  }, [isPlaying, playSpeed, activeEpisode, playerState, maxUnlockedTime]);

  // Restart values on launching a specific story episode
  const startEpisode = (epId: string, forceChapterIdx?: number) => {
    const ep = EPISODES_DATABASE.find(e => e.id === epId);
    if (!ep) return;

    let targetChapterIdx = 0;
    if (forceChapterIdx !== undefined) {
      targetChapterIdx = forceChapterIdx;
    } else {
      const savedCheck = localStorage.getItem(`sparc_checkpoint_${epId}`);
      if (savedCheck !== null) {
        targetChapterIdx = Number(savedCheck);
      }
    }

    setActiveEpisodeId(epId);
    
    const startTime = targetChapterIdx * CHAPTER_DURATION;
    const initialMaxUn = startTime + ep.chapters[targetChapterIdx].triggerTime;
    
    setCurrentTime(startTime);
    setMaxUnlockedTime(initialMaxUn);
    setIsPlaying(true);
    setPlayerState('intro');
    setSelectedChoiceIndex(null);
    setEpisodeRoute([]);
    setIsEpisodeCompleted(false);
    setFinalScoreSummary(null);

    // Initial audio drone trigger
    setTimeout(() => {
      synthRef.current.startDrone();
    }, 100);
  };

  const togglePlayback = () => {
    if (playerState === 'decision' || playerState === 'takeaway') return;
    setIsPlaying(!isPlaying);
  };

  // Enforces forward-only seeking and prevents skips past active decision points
  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (playerState === 'decision' || playerState === 'takeaway') return;
    const totalEpisodeDuration = (activeEpisode?.chapters.length || 1) * CHAPTER_DURATION;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickedPercentage = clickX / rect.width;
    const proposedTime = Number((clickedPercentage * totalEpisodeDuration).toFixed(1));

    // Allow seeking back or forth, but clamp forward seek to maxUnlockedTime
    const finalSeek = Math.min(Math.max(proposedTime, 0), maxUnlockedTime);
    setCurrentTime(finalSeek);
  };

  const handleDecisionSelection = (choiceIndex: number) => {
    if (selectedChoiceIndex !== null) return;
    setSelectedChoiceIndex(choiceIndex);
    setIsPlaying(false);

    if (!activeChapter) return;
    const choice = activeChapter.choices[choiceIndex];

    const updatedRoute = [...episodeRoute, {
      chapterTitle: activeChapter.chapterTitle,
      selectedChoice: choice
    }];
    setEpisodeRoute(updatedRoute);

    // Trigger audio cues based on correction status
    if (choice.isCorrect) {
      synthRef.current.playSuccessChime();
    } else {
      synthRef.current.playVulnerabilityDefound();
    }

    // Transition player state to show immediate simulated outcome sequence
    setPlayerState('consequence');
  };

  const proceedFromConsequenceToTakeaway = () => {
    setPlayerState('takeaway');
  };

  const proceedToNextChapterOrComplete = async () => {
    if (!activeEpisode) return;

    // Check if there is a next chapter
    if (activeChapterIndex + 1 < activeEpisode.chapters.length) {
      const nextIdx = activeChapterIndex + 1;
      // Save checkpoint in localStorage
      localStorage.setItem(`sparc_checkpoint_${activeEpisode.id}`, String(nextIdx));
      
      const startTime = nextIdx * CHAPTER_DURATION;
      const nextMaxUn = startTime + activeEpisode.chapters[nextIdx].triggerTime;
      
      setCurrentTime(startTime);
      setMaxUnlockedTime(nextMaxUn);
      setSelectedChoiceIndex(null);
      setPlayerState('intro');
      setIsPlaying(true);
      synthRef.current.playSuccessChime();
    } else {
      // Ep finished, calculate XP & save status
      const correctCount = episodeRoute.filter(r => r.selectedChoice.isCorrect).length;
      const totalCount = activeEpisode.chapters.length;
      
      // proportional scoring
      const successRatio = correctCount / totalCount;
      const finalXpAward = Math.round(activeEpisode.xpReward * (0.6 + 0.4 * successRatio));

      setFinalScoreSummary({
        correctCount,
        maxCount: totalCount,
        xpGranted: finalXpAward
      });
      setIsEpisodeCompleted(true);
      // Clear checkpoint since it's fully mastered!
      localStorage.removeItem(`sparc_checkpoint_${activeEpisode.id}`);

      // Save complete triggers to parent
      const isFirstTime = !completedStories.includes(activeEpisode.id);
      console.log("completedStories:", completedStories);
      console.log("activeEpisode:", activeEpisode.id);
      if (isFirstTime) {
        const nextCompleted = [...completedStories, activeEpisode.id];
        setCompletedStories(nextCompleted);
        console.log("Awarding XP:", finalXpAward);
        // Update user stats
        await onUpdateUser({
            xpPoints: user.xpPoints + finalXpAward,
            badges: user.badges.includes("Cinematic Cybershield")
                ? user.badges
                : [...user.badges, "Cinematic Cybershield"],

            completedTutorials: [
                ...(user.completedTutorials || []),
                activeEpisode.id
            ]
        });
      }
    }
  };

  const exitEpisodeToCatalog = () => {
    synthRef.current.stopDrone();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    setActiveEpisodeId(null);
    setCurrentTime(0);
    setMaxUnlockedTime(0);
    setIsPlaying(false);
    setPlayerState('intro');
    setSelectedChoiceIndex(null);
    setEpisodeRoute([]);
    setIsEpisodeCompleted(false);
    setFinalScoreSummary(null);
  };

  // Filter episodes based on selections
  const filteredEpisodes = EPISODES_DATABASE.filter(ep => {
    const matchesSearch = ep.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ep.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || ep.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'All' || ep.difficulty === difficultyFilter;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const completedCount = completedStories.filter(id => EPISODES_DATABASE.some(ep => ep.id === id)).length;
  const totalCount = EPISODES_DATABASE.length;

  return (
    <div id="storyteller_integrated_player" className="w-full space-y-6 select-none font-sans text-slate-800">
      
      {/* ----------------- CORE CATALOG VIEW ----------------- */}
      {!activeEpisodeId ? (
        <div id="catalog_browse_screen" className="space-y-6 animate-fadeIn">
          
          {/* PREMIUM HERO BANNER SECTION */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6.5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
            <div className="absolute right-0 top-0 w-96 h-96 bg-blue-50/40 rounded-full filter blur-3xl pointer-events-none -mr-32 -mt-32" />
            
            <div className="space-y-2.5 max-w-2xl relative z-10">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-blue-600 bg-blue-50 border border-blue-100/30 px-2.5 py-1 rounded">
                  <Tv className="w-3.5 h-3.5" />
                  INTERACTIVE CINEMA MODULE
                </span>
                {completedCount === totalCount && (
                  <span className="flex items-center gap-1 text-[9px] uppercase font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150">
                    <Check className="w-3 h-3" /> ALL EPISODES MASTERED
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Cyber Awareness Video Course
              </h1>
              <p className="text-xs text-slate-500 leading-relaxed">
                Step away from dry quizzes. Learn vital security reflexes through immersive video-driven storytelling scenarios. Observe real-life cyber threats unfold, analyze screens, and make tactical branch decisions to safeguard operational spaces.
              </p>
            </div>

            {/* Live stats card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 min-w-[260px] space-y-3.5 shrink-0 relative z-10">
              <div className="flex justify-between items-center text-xs text-slate-505 font-bold">
                <span>Mastery Progress</span>
                <span className="font-mono text-slate-800 font-extrabold">{completedCount} / {totalCount} Episodes Done</span>
              </div>
              
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-700"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-450 font-mono pt-0.5">
                <span>Completed: {Math.round((completedCount / totalCount) * 100 || 0)}%</span>
                <span className="text-blue-600 font-bold">+{completedCount * 200} XP Earned</span>
              </div>
            </div>
          </div>

          {/* CATALOG FILTERS CONTROLS */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-xs">
              <input 
                type="text"
                placeholder="Search episodes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3.5 pr-8 py-2 text-xs border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-500 bg-slate-50/50"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto justify-start md:justify-end">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mr-2 hidden md:inline-block">Filter Topics:</span>
              {['All', 'Phishing Awareness', 'Scam Awareness', 'Privacy Protection', 'Network Security'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat 
                      ? 'bg-blue-600 text-white font-bold shadow-xs' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat === 'All' ? 'All Topics' : cat}
                </button>
              ))}
            </div>

          </div>

          {/* GRID OF STREAMING EPISODE CARDS */}
          {filteredEpisodes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEpisodes.map((episode) => {
                const isDone = completedStories.includes(episode.id);
                return (
                  <div 
                    key={episode.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 transition duration-250 flex flex-col group relative"
                  >
                    {/* Episodial Vector Thumbnail */}
                    <div className={`h-40 bg-gradient-to-r ${episode.thumbnailGradient} p-5 relative flex flex-col justify-between overflow-hidden shrink-0`}>
                      
                      {/* Ambient Grid overlay to simulate movie frame */}
                      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 opacity-60 pointer-events-none" />
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:14px_14px]" />

                      {/* Top elements */}
                      <div className="flex justify-between items-start relative z-10">
                        <span className="text-[9px] font-mono font-bold bg-white/10 hover:bg-white/15 text-white backdrop-blur-md border border-white/20 px-2 py-0.5 rounded tracking-wide uppercase">
                          {episode.category}
                        </span>
                        
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] font-mono text-white px-2 py-0.5 rounded-full font-bold uppercase shrink-0 ${
                            episode.difficulty === 'Easy' ? 'bg-emerald-600/80' : episode.difficulty === 'Medium' ? 'bg-amber-600/80' : 'bg-rose-600/80'
                          }`}>
                            {episode.difficulty}
                          </span>
                        </div>
                      </div>

                      {/* Visual Graphic Representation of Scenario inside thumbnail */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition duration-300 shadow-lg">
                          <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                        </div>
                      </div>

                      {/* Bottom row: Length / Rewards */}
                      <div className="flex justify-between items-end relative z-10">
                        <span className="text-[10px] font-mono font-extrabold text-white/95 flex items-center gap-1 bg-black/30 backdrop-blur-xs px-2 py-0.5 rounded">
                          <Clock className="w-3.5 h-3.5 text-blue-300" />
                          {episode.duration} Min
                        </span>

                        {isDone && (
                          <span className="text-[9px] font-mono text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded font-black tracking-wide uppercase flex items-center gap-1">
                            <Check className="w-3 h-3" /> COMPLETED
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Meta/Descriptions */}
                    <div className="p-5.5 space-y-4.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="font-extrabold text-base text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                          {episode.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {episode.description}
                        </p>
                      </div>

                      {/* Objective Checklist block */}
                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-left">
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider mb-1">
                          Academy Learning Target
                        </span>
                        <p className="text-xs text-slate-650 leading-normal">
                          {episode.learningObjective}
                        </p>
                      </div>

                      {/* Bottom trigger row */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
                        <div className="flex items-center gap-1">
                          <Award className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-mono font-extrabold text-slate-700">+{episode.xpReward} XP</span>
                        </div>

                        {localStorage.getItem(`sparc_checkpoint_${episode.id}`) !== null ? (
                          <div className="flex gap-2.5">
                            <button
                              onClick={() => startEpisode(episode.id)} // Starts from saved chapter
                              className="px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-700 hover:to-indigo-750 text-white text-xs font-extrabold rounded-lg tracking-tight transition cursor-pointer shadow-md"
                              title="Resume from your last saved chapter"
                            >
                              Resume Ch. {Number(localStorage.getItem(`sparc_checkpoint_${episode.id}`)) + 1}
                            </button>
                            <button
                              onClick={() => startEpisode(episode.id, 0)} // Restart: force target chapter 0
                              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-705 text-xs font-bold rounded-lg transition cursor-pointer border border-slate-200"
                              title="Start from the first chapter"
                            >
                              Restart S1
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEpisode(episode.id)}
                            className={`px-4.5 py-2 text-xs font-bold rounded-lg transition duration-150 flex items-center gap-1 cursor-pointer ${
                              isDone 
                                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' 
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                            }`}
                          >
                            {isDone ? 'Replay Course' : 'Launch Episode'}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 border-dashed rounded-xl p-16 text-center text-slate-400">
              <Compass className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="font-bold text-slate-700 text-sm">No episodes match filters</h4>
              <p className="text-xs text-slate-400 mt-1">Try resetting your search query or selecting a different category track.</p>
            </div>
          )}

        </div>
      ) : (
        
        // ----------------- CINEMATIC IMMERSIVE PLAYER VIEW -----------------
        <div id="immersive_playback_room" className="space-y-6 animate-fadeIn">
          
          {/* TOP NAV BAR - EXIT CONTROLS */}
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-3 shadow-xs">
            <button 
              onClick={exitEpisodeToCatalog}
              className="flex items-center gap-2 hover:text-slate-900 text-slate-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5 text-slate-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Exit Episode Catalog</span>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-mono font-bold bg-slate-100 border border-slate-250 px-2.5 py-1 rounded text-slate-600">
                ACTIVE EPISODE
              </span>
              <span className="font-extrabold text-xs text-slate-855 tracking-tight hidden sm:inline-block">
                {activeEpisode?.title}
              </span>
            </div>
          </div>

          {!isEpisodeCompleted ? (
            // --- LIVE PLAYING CONTAINER GRID ---
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* PRIMARY PLAYER CONTAINER (LEFT LARGE PANEL) */}
              <div className="lg:col-span-8 space-y-5">
                
                {/* HIGH-FIDELITY SIMULATED VIDEO PLAYER */}
                <div 
                  id="cyber_cinema_screen" 
                  className={`bg-slate-950 overflow-hidden relative flex flex-col justify-between shadow-lg text-white select-none group transition-all duration-300 ${
                    isFullscreen 
                      ? 'fixed inset-0 z-50 w-screen h-screen p-4 md:p-6 bg-slate-950' 
                      : 'rounded-2xl aspect-video border border-slate-900'
                  }`}
                >
                  
                  {/* LAYER 1: VIRTUAL INTERACTIVE CINEMATIC CANVAS */}
                  <div className="w-full h-full absolute inset-0 flex items-center justify-center p-6 bg-slate-900/40">
                    
                    {/* Visual noise and horizontal scanning lines for video authenticity */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-40" />

                    {/* Immersive cyber simulation decoration elements */}
                    {isPlaying && playerState === 'intro' && (
                      <div className="absolute top-4 left-4 z-20 font-mono text-[8px] text-emerald-400/90 bg-black/80 px-2.5 py-2 rounded-lg border border-emerald-500/25 text-left space-y-0.5 select-none pointer-events-none tracking-tight animate-pulse hidden sm:block">
                        <div className="text-[9px] text-cyan-400 font-bold tracking-wider">// TELEMETRY DECRYPT</div>
                        <div>TICK_TIME: {currentTime.toFixed(1)}s [OK]</div>
                        <div>STATE: STREAM_CONNECTED</div>
                        <div>ENCRYPT: AES_GCM_256</div>
                        <div>THREAT: STAGE_MONITORING</div>
                      </div>
                    )}

                    {isPlaying && playerState === 'intro' && (
                      <div className="absolute top-4 right-4 z-20 font-mono text-[8px] text-blue-400/90 bg-black/80 px-2.5 py-2 rounded-lg border border-blue-500/25 text-right space-y-0.5 select-none pointer-events-none tracking-tight hidden sm:block">
                        <div className="text-[9px] text-pink-400 font-bold tracking-wider">// CADET_STATS</div>
                        <div>STREAK: ACTIVE</div>
                        <div>LEVEL: {user.xpPoints > 1000 ? 'Level 3 Expert' : 'Level 2 Cadet'}</div>
                        <div>NIST_FED: SYNCED</div>
                      </div>
                    )}

                    {/* VIRTUAL DEVICE EMULATOR IN THE CENTER */}
                    <div className={`w-full bg-slate-900 rounded-xl border border-slate-750 p-4.5 relative flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 ${isFullscreen ? 'max-w-4xl h-[70vh] max-h-[580px]' : 'max-w-lg h-full max-h-[290px]'}`}>
                    
                      {/* Sub-device status bar layout */}
                      <div className="flex justify-between items-center pb-2 border-b border-white/5 text-[9px] font-mono uppercase text-white/40 tracking-widest shrink-0">
                        <span>{activeChapter?.visualSetup.title}</span>
                        <div className="flex items-center gap-1">
                          <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                          <span>{isPlaying ? 'FOOTAGE PLAYING' : 'PLAYER PAUSED'}</span>
                        </div>
                      </div>

                      {/* CORE RENDERED SCENARIO FRAME */}
                      <div className="flex-1 py-4 flex items-center justify-center overflow-hidden">
                        
                        {/* A: EMAIL CLIENT SIMULATION CONTAINER */}
                        {activeChapter?.visualSetup.type === 'email' && (
                          <div className="w-full bg-slate-850/90 rounded-lg p-3 text-left space-y-2 border border-white/10 text-white font-sans text-[11px] select-none scale-100 hover:scale-[1.01] transition">
                            <div className="flex justify-between items-start text-[10px] text-white/50 border-b border-white/5 pb-1.5">
                              <div className="space-y-0.5">
                                <p>From: <span className="text-blue-300 font-bold">{activeChapter.visualSetup.data.senderDisplay}</span> &lt;{activeChapter.visualSetup.data.sender}&gt;</p>
                                <p>To: {activeChapter.visualSetup.data.recipient}</p>
                              </div>
                              <span className="font-mono text-[9px] text-amber-400 bg-amber-900/30 px-1.5 py-0.5 rounded tracking-wider">{activeChapter.visualSetup.data.time}</span>
                            </div>
                            
                            <div className="pt-1.5 space-y-1.5">
                              <h5 className="font-extrabold text-white text-[11px] tracking-tight leading-normal">
                                Subject: {activeChapter.visualSetup.data.subject}
                              </h5>
                              <div className="bg-slate-900/40 rounded p-2 border border-white/5 space-y-1 text-white/80 leading-relaxed font-mono text-[9.5px]">
                                <p className="text-amber-300">ALERT EXTREMELY URGENT:</p>
                                <p>Your college score indexed in the Top 1%. Please click below to claim your ₹50,000 allowance direct bank credit.</p>
                                <p className="text-rose-400 font-bold text-center mt-1 blink">⏳ DEADLINE EXPIRES: {activeChapter.visualSetup.data.urgentHours} HOURS</p>
                              </div>
                            </div>

                            {/* Link container highlight inside simulation */}
                            <div className="p-2 bg-blue-600/10 border border-blue-500/20 rounded flex items-center justify-between text-[11px] hover:bg-blue-600/15 cursor-pointer">
                              <span className="text-blue-300 font-mono font-bold">➡ Sec_Claim_Grant_Portal.edu.in</span>
                              <span className="text-[9px] font-mono text-white/40 italic">Hovering target destination...</span>
                            </div>
                          </div>
                        )}

                        {/* B: WHATSAPP SCROLL SIMULATION CONTAINER */}
                        {activeChapter?.visualSetup.type === 'whatsapp' && (
                          <div className="w-full bg-teal-980/90 rounded-lg p-3 text-left space-y-2.5 border border-white/15 scroll-smooth font-sans scale-100 select-none max-w-md">
                            <div className="flex items-center justify-between bg-teal-900/40 p-1.5 rounded text-[10px] text-emerald-300 border border-emerald-500/10">
                              <span className="font-bold">WhatsApp Group: Study Group B</span>
                              <span className="text-white/40 font-mono">15 Members Active</span>
                            </div>

                            <div className="space-y-2">
                              {/* peer bubble message */}
                              <div className="bg-slate-850 border border-white/5 p-2 px-2.5 rounded-lg max-w-[85%] space-y-1 text-white text-[10px] ml-1">
                                <div className="flex justify-between text-[9px] text-slate-400 font-bold">
                                  <span>{activeChapter.visualSetup.data.sender}</span>
                                  <span className="text-amber-400">🚨 VIRAL ALERT</span>
                                </div>
                                <p className="leading-relaxed">{activeChapter.visualSetup.data.message}</p>
                                
                                <div className="bg-teal-900/60 p-1.5 rounded border border-emerald-500/20 mt-1 flex items-center gap-1 justify-between font-mono text-[9px] text-emerald-300">
                                  <span className="underline">{activeChapter.visualSetup.data.link}</span>
                                  <span className="text-[8px] bg-amber-500/20 text-amber-300 px-1 py-0.5 rounded uppercase font-bold">Expires tonight</span>
                                </div>
                              </div>

                              <div className="text-[9px] text-white/30 text-center font-mono py-0.5 flex items-center justify-center gap-1">
                                <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                                <span>3 friends typing...</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* C: INSTAGRAM SECTOR OVERVIEW */}
                        {activeChapter?.visualSetup.type === 'instagram' && (
                          <div className="w-full bg-slate-900 border border-white/10 rounded-lg p-3 text-left text-xs font-sans text-white max-w-md space-y-2.5">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-0.5 shrink-0">
                                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-[7px] font-bold">TR</div>
                              </div>
                              <div>
                                <h6 className="text-[10px] font-bold text-white leading-none">@{activeChapter.visualSetup.data.username}</h6>
                                <p className="text-[8px] text-slate-400 leading-none mt-0.5">{activeChapter.visualSetup.data.location}</p>
                              </div>
                            </div>

                            {/* Simulated Travel coupon card inside instagram */}
                            <div className="bg-amber-500 text-slate-950 p-2.5 rounded-lg space-y-2 border border-amber-600/30 font-mono text-[9px] scale-100 flex items-center justify-between shadow-md">
                              <div className="space-y-1">
                                <p className="text-[8px] text-amber-950 uppercase font-black">BOARDING PERMIT</p>
                                <p className="text-[10px] font-extrabold text-black">{activeChapter.visualSetup.data.boardingPassDetails.passengerName}</p>
                                <p>FLIGHT Route: <span className="font-black">DELHI &gt; MUNICH</span></p>
                                <p>Flight Number: <span className="font-black">{activeChapter.visualSetup.data.boardingPassDetails.flight}</span> // Seat: <span className="font-extrabold">{activeChapter.visualSetup.data.boardingPassDetails.seat}</span></p>
                              </div>
                              <div className="bg-white p-1 text-center font-mono rounded border flex flex-col justify-center items-center shrink-0">
                                <div className="w-10 h-6 bg-[repeating-linear-gradient(90deg,#000,#000_1px,#fff_1px,#fff_3px)] border-b border-black mb-0.5" />
                                <span className="text-[7px] font-black tracking-tight font-sans text-slate-800 uppercase block scale-90">PNR CONFI:</span>
                                <span className="text-[8px] font-mono font-black text-rose-600 uppercase block leading-none">{activeChapter.visualSetup.data.boardingPassDetails.pnr}</span>
                              </div>
                            </div>

                            <p className="text-[10px] text-white/80 leading-relaxed font-sans mt-1">
                              {activeChapter.visualSetup.data.caption}
                            </p>
                          </div>
                        )}

                        {/* D: SSL CERTIFICATE WARNING OVERVIEW */}
                        {activeChapter?.visualSetup.type === 'ssl-warning' && (
                          <div className="w-full bg-rose-950/20 border border-rose-500/20 rounded-lg p-3 text-left space-y-2.5 max-w-md select-none">
                            <div className="bg-rose-950/40 p-1.5 border border-rose-600/30 rounded text-rose-400 flex items-center justify-between text-[10px] font-mono">
                              <span className="font-bold flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                CERTIFICATE SIGNATURE INCORRECT
                              </span>
                              <span className="text-[8px] font-black">{activeChapter.visualSetup.data.warningCode}</span>
                            </div>

                            <div className="bg-slate-900 border border-white/5 rounded p-2.5 font-mono text-[9px] text-white/90 space-y-1">
                              <p>Incoming Target Destination: <span className="text-rose-400">{activeChapter.visualSetup.data.url}</span></p>
                              <p className="text-white/40">Authority Status: SYSTEM NOT TRUSTED</p>
                              <p>SSL Encryption Status: <span className="text-amber-400">{activeChapter.visualSetup.data.isHttps ? 'HTTPS Mismatched' : 'HTTP PLAIN_TEXT_UNSECURED'}</span></p>
                            </div>

                            <div className="text-[9.5px] leading-relaxed text-white/50 pl-1 font-sans">
                              * A remote interception proxy node may be active on this route attempting to capture credential fields.
                            </div>
                          </div>
                        )}

                        {/* E: WI-FI NETWORK SSIDS VIEW */}
                        {activeChapter?.visualSetup.type === 'wifi-list' && (
                          <div className="w-full bg-slate-850/90 rounded-lg p-3 text-left space-y-2.5 mt-1 border border-white/5 text-xs text-white max-w-md select-none font-sans">
                            <div className="bg-blue-900/30 border border-blue-500/20 p-2 rounded text-[10px] text-blue-300">
                              <span className="font-mono font-bold block mb-0.5">Physical Billboard Poster Alert:</span>
                              <p>{activeChapter.visualSetup.data.posterInstructions}</p>
                            </div>

                            <div className="space-y-1">
                              <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-semibold pb-1 border-b border-white/5">Available Wireless Networks:</p>
                              <div className="space-y-1 pt-1 font-mono text-[10px]">
                                {activeChapter.visualSetup.data.foundSsids.map((ssid: any, sIdx: number) => (
                                  <div key={sIdx} className="flex justify-between items-center p-1.5 bg-slate-900/60 rounded border border-white/5 hover:border-blue-500/30">
                                    <span className="font-bold">{ssid.name}</span>
                                    <div className="flex gap-2 text-[8px] items-center">
                                      <span className={ssid.secure ? 'text-emerald-400 bg-emerald-900/20 px-1 py-0.5 rounded' : 'text-amber-400 bg-amber-900/20 px-1 py-0.5 rounded'}>
                                        {ssid.secure ? 'ENCRYPTED' : 'OPEN'}
                                      </span>
                                      <span className="text-white/30">Signal: {ssid.strength}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* F: HOTEL TELEPHONY SCAM CONTAINER */}
                        {activeChapter?.visualSetup.type === 'hotel-call' && (
                          <div className="w-full bg-slate-900 border border-white/10 rounded-lg p-3.5 text-left text-xs font-sans text-white max-w-sm space-y-3">
                            <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                              <span className="text-[8px] font-mono text-white/40 tracking-widest">INTERCOM PHONE SYSTEM</span>
                              <span className="text-rose-500 font-extrabold animate-pulse tracking-tight text-[9px]">☎ INCOMING DIAL</span>
                            </div>

                            <div className="text-center py-2 space-y-1">
                              <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center animate-wiggle mx-auto">
                                <Smartphone className="w-5 h-5" />
                              </div>
                              <h6 className="font-extrabold text-[12px] text-white pt-2">Extension: {activeChapter.visualSetup.data.incomingCaller}</h6>
                              <p className="text-[9.5px] text-amber-300 leading-normal">{activeChapter.visualSetup.data.claim}</p>
                            </div>

                            <div className="bg-slate-950 text-white/45 p-1.5 rounded text-center font-mono text-[8px] tracking-wide border border-white/5">
                              Intercom status: Audio stream active. Requesting credit details.
                            </div>
                          </div>
                        )}

                      </div>

                      {/* Video Player subtitle stream in footer of the simulation canvas */}
                      <div className={`bg-black/75 rounded-lg p-2.5 text-center text-[10.5px] font-sans leading-relaxed text-white/95 shrink-0 relative z-10 border border-white/5 select-none animate-fadeIn ${isFullscreen ? 'max-w-2xl text-xs px-5 py-3.5' : 'max-w-md mx-auto'}`}>
                        {showSubtitles ? (
                          <p>
                            <span className="text-blue-400 font-extrabold">Narrator:</span> {
                              playerState === 'intro' ? activeChapter?.narrativeText :
                              playerState === 'decision' ? "Critical Choicepoint reached. Analyze choices to advance scenario safely." :
                              playerState === 'consequence' ? activeChapter?.choices[selectedChoiceIndex!]?.feedback :
                              "Review study tips, then click 'Advance Chapter' to continue details."
                            }
                          </p>
                        ) : (
                          <p className="text-white/30 italic">Subtitles muted. Click subtitles icon on panel to display.</p>
                        )}
                      </div>

                    </div>

                  </div>

                  {/* LAYER 2: INTERACTIVE CHOICE OVERLAY (Futuristic compact floating card inside corner) */}
                  {playerState === 'decision' && (
                    <div className="absolute right-4 bottom-14 md:bottom-16 w-[310px] sm:w-[380px] bg-slate-900/95 backdrop-blur-md text-white rounded-xl p-4 shadow-2xl border border-cyan-500/40 space-y-3.5 animate-scaleUp text-left z-40 pointer-events-auto max-h-[85%] overflow-y-auto">
                      
                      {/* Title details */}
                      <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                        <div className="w-8 h-8 rounded-lg bg-cyan-900/30 text-cyan-400 border border-cyan-500/20 flex items-center justify-center shrink-0">
                          <Info className="w-4 h-4" />
                        </div>
                        <div className="space-y-0.5 text-left">
                          <span className="text-[8.5px] font-mono text-cyan-400 font-extrabold uppercase tracking-widest block leading-none pt-0.5">
                            CHAPTER CHOICEPOINT
                          </span>
                          <h4 className="font-extrabold text-xs text-slate-100 leading-tight">
                            {activeChapter?.chapterTitle}
                          </h4>
                        </div>
                      </div>

                      {/* Question text */}
                      <p className="text-[10px] text-slate-300 leading-relaxed font-semibold bg-black/40 border-l-2 border-l-cyan-400 p-2 rounded">
                        {activeChapter?.narrativeText} Under this scenario, what action do you take?
                      </p>

                      {/* Interactive Branch Options */}
                      <div className="grid grid-cols-1 gap-2">
                        {activeChapter?.choices.map((choice, index) => (
                          <button
                            key={index}
                            onClick={() => handleDecisionSelection(index)}
                            className="w-full text-left p-2.5 rounded-lg border border-white/10 bg-slate-800/40 hover:border-cyan-400 hover:bg-cyan-950/30 transition duration-150 flex justify-between items-center group cursor-pointer"
                          >
                            <span className="text-[10px] font-semibold text-slate-200 group-hover:text-cyan-200 leading-normal pr-4">
                              {choice.text}
                            </span>
                            
                            <span className="w-5 h-5 rounded bg-slate-900 border border-white/10 text-slate-400 text-[9px] font-mono font-black flex items-center justify-center shrink-0 group-hover:bg-cyan-900 group-hover:border-cyan-400 group-hover:text-cyan-200">
                              {String.fromCharCode(65 + index)}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="text-[8.5px] text-slate-450 font-mono text-center select-none opacity-45">
                        * Choice determines remaining story cinematic layout path
                      </div>

                    </div>
                  )}

                  {/* LAYER 3: DYNAMIC CONSEQUENCE OVERLAY (Futuristic floating outcome card inside corner) */}
                  {playerState === 'consequence' && selectedChoiceIndex !== null && (
                    <div className="absolute right-4 bottom-14 md:bottom-16 w-[310px] sm:w-[380px] bg-slate-900/95 backdrop-blur-md text-white rounded-xl p-4 shadow-2xl border border-pink-500/40 space-y-3.5 animate-scaleUp text-left z-40 pointer-events-auto max-h-[85%] overflow-y-auto">
                      
                      {/* Head status bar */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                          <span className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                            DECISION RESULT TELEMETRY
                          </span>
                        </div>
                        
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-black uppercase tracking-wide border ${
                          activeChapter?.choices[selectedChoiceIndex].isCorrect 
                            ? 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30' 
                            : 'text-rose-400 bg-rose-950/40 border-rose-500/30'
                        }`}>
                          {activeChapter?.choices[selectedChoiceIndex].isCorrect ? 'SECURE_ALIGN' : 'THREAT_COMPROMISE'}
                        </span>
                      </div>

                      {/* Visual Consequence Simulation Container */}
                      <div className={`p-3 rounded-lg border flex flex-col gap-1.5 ${
                        activeChapter?.choices[selectedChoiceIndex].isCorrect 
                          ? 'bg-emerald-950/20 border-emerald-500/20' 
                          : 'bg-rose-950/20 border-rose-500/20'
                      }`}>
                        <div className="flex items-center gap-2">
                          {activeChapter?.choices[selectedChoiceIndex].isCorrect ? (
                            <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
                          ) : (
                            <ShieldAlert className="w-4.5 h-4.5 text-rose-400 animate-bounce" />
                          )}
                          <span className="font-bold text-[10px] text-slate-100 uppercase tracking-tight">
                            {activeChapter?.choices[selectedChoiceIndex].consequenceVisual.title}
                          </span>
                        </div>
                        <p className="text-[9.5px] text-slate-200 font-mono leading-relaxed pl-6 border-l border-white/20 p-2 rounded bg-black/20">
                          {activeChapter?.choices[selectedChoiceIndex].consequenceVisual.details}
                        </p>
                      </div>

                      {/* Explanation description paragraphs */}
                      <div className="text-left space-y-1 bg-black/40 p-2.5 rounded border border-white/5">
                        <span className="text-[8.5px] font-mono text-cyan-400 uppercase block tracking-wider font-bold">// SYSTEM CONSEQUENCE DETAILS</span>
                        <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
                          {activeChapter?.choices[selectedChoiceIndex].consequence}
                        </p>
                      </div>

                      {/* Continue Button to transition out */}
                      <div className="flex justify-end pt-2 border-t border-white/10">
                        <button
                          onClick={proceedFromConsequenceToTakeaway}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-750 text-white rounded-lg text-[10px] font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-md duration-100"
                        >
                          Analyze Learning Takeaway
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  )}

                  {/* LAYER 4: DETAILED CONCEPT TAKEAWAY PANEL */}
                  {playerState === 'takeaway' && selectedChoiceIndex !== null && (
                    <div className="absolute right-4 bottom-14 md:bottom-16 w-[310px] sm:w-[410px] bg-slate-900/98 backdrop-blur-md text-white rounded-xl p-4 shadow-2xl border border-emerald-500/40 space-y-3.5 animate-scaleUp text-left z-40 pointer-events-auto max-h-[85%] overflow-y-auto">
                      
                      {/* Title block */}
                      <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-4.5 h-4.5" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[8.5px] font-mono text-emerald-400 font-extrabold uppercase block leading-none pt-0.5 tracking-wider">
                            SYLLABUS SEC_EXAM NOTE
                          </span>
                          <h4 className="font-extrabold text-xs text-slate-100 leading-tight">
                            {activeChapter?.choices[selectedChoiceIndex].explanation.title}
                          </h4>
                        </div>
                      </div>

                      {/* Visual checklist insights */}
                      <div className="space-y-1.5">
                        <span className="text-[8.5px] font-mono text-slate-400 uppercase tracking-wider font-extrabold block">// CORE DEFENSE VECTORS</span>
                        
                        <div className="grid grid-cols-1 gap-1.5">
                          {activeChapter?.choices[selectedChoiceIndex].explanation.bullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-2 text-[9.5px] text-slate-350 bg-black/40 p-2 rounded border border-white/5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="leading-relaxed font-medium">{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Practical safeguard tip block */}
                      <div className="bg-cyan-950/30 border border-cyan-500/20 rounded-lg p-2.5 flex items-start gap-2 text-[9px] text-cyan-200 leading-normal">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <p>
                          <span className="font-extrabold text-cyan-300">Safeguard Tip:</span> {activeChapter?.choices[selectedChoiceIndex].explanation.tip}
                        </p>
                      </div>

                      {/* Conclude Chapter button to progress */}
                      <div className="flex justify-between items-center pt-2.5 border-t border-white/10">
                        <span className="text-[8px] font-mono text-slate-550">Mastery point synced securely</span>
                        
                        <button
                          onClick={proceedToNextChapterOrComplete}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-750 text-white rounded-lg text-[10px] font-black tracking-tight transition duration-150 flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          {activeChapterIndex + 1 < (activeEpisode?.chapters.length || 0) 
                            ? 'Advance Next Chapter' 
                            : 'Complete Episode'
                          }
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  )}

                  {/* LAYER 5: STANDARD MOVIE PLAYER CONTROLS (Floating in bottom section) */}
                  <div className="bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 shrink-0 space-y-3 relative z-30 transition-opacity duration-300 pointer-events-auto">
                    
                    {/* Progress Slider Stream */}
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-white/70 select-none">
                        {Math.floor(currentTime / 60)}:{(Math.floor(currentTime % 60)).toString().padStart(2, '0')}
                      </span>
                      
                      <div 
                        onClick={handleTimelineClick}
                        className="flex-1 bg-white/20 h-1.5 rounded-full overflow-hidden relative cursor-pointer select-none group/timeline"
                      >
                        {/* Interactive Chapter markers highlights */}
                        {activeEpisode?.chapters.map((ch, idx) => {
                          const totalSecs = (activeEpisode?.chapters.length || 1) * CHAPTER_DURATION;
                          const pct = ((idx * CHAPTER_DURATION + ch.triggerTime) / totalSecs) * 100;
                          return (
                            <div 
                              key={ch.id} 
                              className="absolute top-0 bottom-0 w-1.5 bg-amber-500 border border-black rounded-full shrink-0 -ml-0.5 z-10 hover:scale-125 transition-transform"
                              style={{ left: `${pct}%` }}
                              title={`${ch.chapterTitle} Choicepoint`}
                            />
                          );
                        })}

                        {/* Play progress highlight bar */}
                        <div 
                          className="bg-blue-600 h-full rounded-full transition-all duration-300"
                          style={{ width: `${(currentTime / ((activeEpisode?.chapters.length || 1) * CHAPTER_DURATION)) * 100}%` }}
                        />
                      </div>

                      <span className="text-[10px] font-mono text-white/70 select-none">
                        {Math.floor(((activeEpisode?.chapters.length || 1) * CHAPTER_DURATION) / 60)}:{(Math.floor(((activeEpisode?.chapters.length || 1) * CHAPTER_DURATION) % 60)).toString().padStart(2, '0')}
                      </span>
                    </div>

                    {/* Button Panel Controls */}
                    <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-white gap-3.5">
                      
                      {/* Left Block: Play & Sound controls */}
                      <div className="flex flex-wrap items-center gap-4">
                        <button 
                          onClick={togglePlayback}
                          disabled={playerState === 'decision' || playerState === 'takeaway'}
                          className={`focus:outline-none transition shrink-0 ${
                            playerState === 'decision' || playerState === 'takeaway' 
                              ? 'opacity-30 cursor-not-allowed' 
                              : 'hover:text-blue-400 hover:scale-105 active:scale-95 cursor-pointer'
                          }`}
                        >
                          {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                        </button>

                        <div className="flex items-center gap-1.5 group/volume cursor-pointer">
                          <button 
                            onClick={() => setIsMuted(!isMuted)}
                            className="focus:outline-none hover:text-blue-400"
                          >
                            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>
                          
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={isMuted ? 0 : volume}
                            onChange={(e) => {
                              setVolume(Number(e.target.value));
                              setIsMuted(false);
                            }}
                            className="w-16 h-1 bg-white/20 hover:bg-white/30 rounded-lg appearance-none cursor-pointer focus:outline-none accent-blue-500 scale-75 origin-left"
                          />
                        </div>

                        {/* Interactive Sound Settings Box */}
                        <div className="flex items-center gap-2.5 bg-black/45 border border-white/10 rounded-lg px-2.5 py-1 text-[10px] select-none">
                          <button 
                            onClick={() => setIsMusicEnabled(!isMusicEnabled)}
                            className={`flex items-center gap-1 hover:text-white transition cursor-pointer ${isMusicEnabled ? 'text-cyan-450 font-bold' : 'text-slate-400'}`}
                            title="Ambient Synth Track"
                          >
                            <Music className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Drone</span>
                          </button>
                          <div className="w-[1px] h-3 bg-white/10" />
                          <button 
                            onClick={() => setIsSfxEnabled(!isSfxEnabled)}
                            className={`flex items-center gap-1 hover:text-white transition cursor-pointer ${isSfxEnabled ? 'text-cyan-450 font-bold' : 'text-slate-400'}`}
                            title="Sound Effects Cues"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">SFX</span>
                          </button>
                          <div className="w-[1px] h-3 bg-white/10" />
                          <button 
                            onClick={() => setIsVoiceoverEnabled(!isVoiceoverEnabled)}
                            className={`flex items-center gap-1 hover:text-white transition cursor-pointer ${isVoiceoverEnabled ? 'text-cyan-455 font-bold' : 'text-slate-400'}`}
                            title="Synthetic Voiceover Narrations"
                          >
                            <Smartphone className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Voice</span>
                          </button>
                        </div>

                        {/* Simulated Equalizer Wave indicator */}
                        <div className="flex items-end gap-0.5 h-4 pb-0.5 shrink-0 px-2 lg:flex" title="Narration Wave">
                          {equalizerBars.map((barHeight, bIdx) => (
                            <div 
                              key={bIdx}
                              className="w-[1.5px] bg-blue-500 rounded-full transition-all duration-150"
                              style={{ height: `${isPlaying && playerState === 'intro' ? barHeight : 15}%` }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Right Block: Speed/Subtitles icons */}
                      <div className="flex items-center gap-4 select-none">
                        
                        {/* Subtitle toggler */}
                        <button 
                          onClick={() => setShowSubtitles(!showSubtitles)}
                          className={`focus:outline-none transition ${showSubtitles ? 'text-blue-400' : 'text-slate-400'} hover:scale-105 cursor-pointer`}
                          title="Toggle Subtitles captions"
                        >
                          <Subtitles className="w-4.5 h-4.5" />
                        </button>

                        {/* Speed multiplier pill selector */}
                        <div className="flex gap-1 text-[10px] font-mono bg-white/10 rounded-md p-1 border border-white/5 select-none shrink-0">
                          {[1, 1.5, 2].map(speed => (
                            <button
                              key={speed}
                              onClick={() => setPlaySpeed(speed)}
                              className={`px-1.5 py-0.5 rounded transition font-bold select-none cursor-pointer ${playSpeed === speed ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>

                        {/* Fullscreen Button */}
                        <button 
                          onClick={toggleFullscreen}
                          className="focus:outline-none text-slate-400 hover:text-blue-400 transition cursor-pointer hover:scale-105 active:scale-95" 
                          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                        >
                          {isFullscreen ? <Minimize className="w-4 h-4 text-cyan-400" /> : <Maximize className="w-4 h-4" />}
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

                {/* EPISODE NARRATIVE DATA FOOTER */}
                <div className="bg-white border border-slate-200 rounded-xl p-5.5 space-y-4 shadow-xs text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-blue-650 tracking-widest uppercase font-extrabold bg-blue-50 px-2 py-0.5 rounded inline-block">
                      Learning Syllabus
                    </span>
                    <h2 className="font-extrabold text-base text-slate-900 tracking-tight">{activeEpisode?.title}</h2>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{activeEpisode?.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-left">
                      <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider mb-1">Learning Target Objective:</span>
                      <p className="text-xs text-slate-655 leading-normal">{activeEpisode?.learningObjective}</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-left">
                      <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider mb-2">Technical Core Competence:</span>
                      <div className="flex flex-wrap gap-1">
                        {activeEpisode?.skillsImproved.map((skill, sIdx) => (
                          <span 
                            key={sIdx}
                            className="text-[9.5px] font-medium bg-white text-slate-700 border border-slate-200 px-2 py-0.5 rounded shadow-2xs font-sans"
                          >
                            ✓ {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* EPISODE SCENARIO CHAPTER LOG PANEL (RIGHT SIDE PANEL) */}
              <div className="lg:col-span-4 space-y-4 text-left">
                
                <div className="bg-white border border-slate-200 rounded-2xl p-4.5 space-y-4">
                  
                  <div className="space-y-1 pb-1 border-b border-slate-100">
                    <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase tracking-widest block">
                      Course Play Map
                    </span>
                    <h4 className="font-black text-xs text-slate-850">
                      Episode Narrative Chapters:
                    </h4>
                  </div>

                  {/* Scenarios chapters links */}
                  <div className="space-y-3">
                    {activeEpisode?.chapters.map((ch, idx) => {
                      const isActive = idx === activeChapterIndex && !isEpisodeCompleted;
                      const isPast = idx < activeChapterIndex || isEpisodeCompleted;
                      const isNotYet = idx > activeChapterIndex && !isEpisodeCompleted;

                      return (
                        <div 
                          key={ch.id}
                          className={`p-3 rounded-xl border transition-all text-xs flex gap-3 ${
                            isActive 
                              ? 'bg-blue-50/50 border-blue-450 text-blue-900 font-semibold shadow-xs' 
                              : isPast 
                                ? 'border-slate-150 text-slate-500 bg-slate-50/35'
                                : 'border-slate-100 text-slate-400 bg-slate-50/10'
                          }`}
                        >
                          <div className="pt-0.5 shrink-0">
                            {isPast ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <div className={`w-4 h-4 rounded-full border text-[10px] font-mono font-black flex items-center justify-center shrink-0 ${
                                isActive ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-slate-50 text-slate-400'
                              }`}>
                                {idx + 1}
                              </div>
                            )}
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <span className="text-[8.5px] font-mono text-slate-400 block uppercase tracking-wider leading-none">Chapter 0{idx + 1}</span>
                            <h5 className={`text-xs font-extrabold leading-none truncate ${isActive ? 'text-blue-900' : 'text-slate-800'}`}>
                              {ch.chapterTitle}
                            </h5>
                            <p className="text-[10px] text-slate-450 leading-relaxed max-w-[210px] mt-0.5 truncate">
                              {ch.narrativeText}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>

                {/* CURRENT PLAY LOG ACCORDION (Shows history/consequence chosen) */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4.5 space-y-3.5">
                  <div className="pb-1 border-b border-slate-100">
                    <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase tracking-widest block">
                      Active Decisions
                    </span>
                    <h4 className="font-extrabold text-xs text-slate-850">
                      Live Decision Branch Logs:
                    </h4>
                  </div>

                  {episodeRoute.length > 0 ? (
                    <div className="space-y-2.5">
                      {episodeRoute.map((step, idx) => (
                        <div 
                          key={idx} 
                          className={`p-2.5 rounded-xl border text-[10.5px] text-left space-y-1.5 ${
                            step.selectedChoice.isCorrect 
                              ? 'bg-emerald-50/30 border-emerald-150' 
                              : 'bg-rose-50/30 border-rose-150'
                          }`}
                        >
                          <div className="flex justify-between items-center text-[8.5px] font-mono text-slate-450">
                            <span>Chapter: {step.chapterTitle}</span>
                            <span className={`font-black uppercase tracking-wider ${
                              step.selectedChoice.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                            }`}>
                              {step.selectedChoice.isCorrect ? 'Approved safe Path' : 'Unsecure vulnerability'}
                            </span>
                          </div>
                          
                          <p className="font-semibold text-slate-800 leading-normal truncate">{step.selectedChoice.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400 text-center py-4 font-mono">No active decisions recorded yet.</p>
                  )}
                </div>

              </div>

            </div>
          ) : (
            // --- CINEMATIC COMPLETED CELEBRATION SCREEN WRAPPER ---
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-8 animate-fadeIn text-left max-w-4xl mx-auto">
              
              {/* Cinematic Top Title Banner */}
              <div className="text-center py-6 border-b border-slate-100 space-y-4 select-none">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 hover:scale-105 duration-200 border border-blue-150 flex items-center justify-center mx-auto shadow-inner relative">
                  <Sparkles className="w-8 h-8" />
                  <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-ping opacity-25" />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-blue-650 font-black tracking-widest uppercase block">
                    Episode Mastery Certified Successfully
                  </span>
                  <h1 className="font-black text-2xl text-slate-900 tracking-tight leading-tight">
                    {activeEpisode?.title}
                  </h1>
                </div>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-sans">
                  Stout cyber defenses maintained! You finished all scenario stages and logged your diagnostic assessments. Review your credentials evaluation below.
                </p>
              </div>

              {/* REWARDS & SUMMARY CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* 1. XP Reward Card */}
                <div className="border border-slate-200 rounded-2xl p-5 flex flex-col justify-between bg-slate-50/50 hover:border-blue-300 transition select-none">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 border border-blue-105 flex items-center justify-center">
                      <Award className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block leading-none">MILESTONE REWARD</span>
                      <h4 className="font-black text-slate-900 text-[18px]">+{finalScoreSummary?.xpGranted} XP</h4>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-mono pt-4 border-t border-slate-200/50 mt-4">
                    Course Completion Milestone points dispatched to user index.
                  </p>
                </div>

                {/* 2. Skills enhanced card */}
                <div className="border border-slate-200 rounded-2xl p-5 flex flex-col justify-between bg-slate-50/50 hover:border-emerald-300 transition">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-105 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block leading-none">ENHANCED CAPABILITY</span>
                      <h5 className="font-extrabold text-[12px] text-slate-800">Skills Enhanced:</h5>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {activeEpisode?.skillsImproved.map((skill, sIdx) => (
                          <span 
                            key={sIdx}
                            className="text-[9px] font-mono font-extrabold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-100/50"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-mono pt-4 border-t border-slate-200/50 mt-4">
                    Analytical capability levels updated in global model profile registry.
                  </p>
                </div>

                {/* 3. Medal/Achievement unlocked */}
                <div className="border border-slate-200 rounded-2xl p-5 flex flex-col justify-between bg-slate-50/50 hover:border-purple-300 transition select-none">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 border border-purple-105 flex items-center justify-center">
                      <Sparkle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block leading-none">MEDAL UNLOCKED</span>
                      <h4 className="font-black text-purple-900 text-sm">Cinematic Cybershield</h4>
                      <p className="text-[10px] text-slate-500 leading-normal">Awarded for navigating complex film decision blocks.</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-mono pt-4 border-t border-slate-200/50 mt-4">
                    Medal pinned securely to academic public portfolio records.
                  </p>
                </div>

              </div>

              {/* STRATEGIC ROUTE BREAKDOWN LEDGER */}
              <div className="space-y-3.5 pt-4">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Assessment Ledger (Correctness: {finalScoreSummary?.correctCount} / {finalScoreSummary?.maxCount})
                </h4>
                
                <div className="space-y-3">
                  {episodeRoute.map((node, nIdx) => (
                    <div 
                      key={nIdx}
                      className={`p-4 rounded-xl border flex items-start gap-4 ${
                        node.selectedChoice.isCorrect 
                          ? 'bg-emerald-50/15 border-emerald-150' 
                          : 'bg-rose-50/15 border-rose-150'
                      }`}
                    >
                      <div className="pt-0.5">
                        {node.selectedChoice.isCorrect ? (
                          <div className="w-5.5 h-5.5 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center text-[10px]">
                            ✓
                          </div>
                        ) : (
                          <div className="w-5.5 h-5.5 rounded-full bg-rose-600 text-white font-extrabold flex items-center justify-center text-[10px]">
                            ✕
                          </div>
                        )}
                      </div>

                      <div className="space-y-1.5 w-full">
                        <div className="flex justify-between items-center w-full font-mono text-[9px] text-slate-400">
                          <span>Chapter {nIdx + 1}: {node.chapterTitle}</span>
                          <span className={`font-black ${node.selectedChoice.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {node.selectedChoice.isCorrect ? 'SAFE SELECTION APPROVED' : 'SECURITY THREAT ACCEPTED'}
                          </span>
                        </div>
                        <p className="font-extrabold text-xs text-slate-800 leading-normal">{node.selectedChoice.text}</p>
                        
                        {/* Summary takeaway review details */}
                        <p className="text-xs leading-relaxed text-slate-500 bg-white/60 p-2.5 rounded border border-slate-200/50 font-sans">
                          <span className="font-extrabold text-slate-700">Reflex takeaway:</span> {node.selectedChoice.consequence}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RELATED EPISODES SUGGESTIONS */}
              <div className="space-y-4 pt-4 border-t border-slate-100 select-none">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest text-left">
                  Recommendations for Related Episodes:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EPISODES_DATABASE.filter(ep => ep.id !== activeEpisode.id).slice(0, 2).map(rep => (
                    <button
                      key={rep.id}
                      onClick={() => startEpisode(rep.id)}
                      className="text-left bg-slate-50/80 hover:bg-slate-100/90 border border-slate-200 hover:border-slate-350 p-4 rounded-xl flex items-center justify-between group transition select-none cursor-pointer"
                    >
                      <div className="space-y-1 min-w-0 pr-4">
                        <span className="text-[8.5px] font-mono font-bold text-blue-600 bg-blue-50/70 border border-blue-100/30 px-1.5 py-0.5 rounded uppercase">
                          {rep.category}
                        </span>
                        <h5 className="font-extrabold text-xs text-slate-800 leading-none truncate pt-1">{rep.title}</h5>
                        <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {rep.duration} Min • +{rep.xpReward} XP
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-400 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* FINAL ACTION PANELS */}
              <div className="flex flex-col sm:flex-row gap-4.5 pt-6 border-t border-slate-100">
                <button
                  onClick={exitEpisodeToCatalog}
                  className="flex-1 py-3 px-5 bg-blue-600 hover:bg-blue-700 hover:scale-[1.01] text-white text-xs font-bold rounded-xl transition text-center shadow-md active:scale-95 duration-100 cursor-pointer"
                >
                  Conclude Course & Exit to Catalog
                </button>

                <button
                  onClick={() => startEpisode(activeEpisode.id)}
                  className="flex-1 py-3 px-5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-250 text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-slate-400" />
                  Replay This Episode Path
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
