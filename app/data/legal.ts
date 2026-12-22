/*
 * Policy pages. {tokens} are filled in from legal-facts.ts and site.ts by LegalDocument.vue.
 * The English text is the reference; have the Gujarati checked by a fluent reader.
 */
import type { Language } from './site'

export type LegalSection = { heading: string; body?: string; items?: string[] }
export type LegalDoc = { title: string; lead: string; sections: LegalSection[] }
export type LegalSlug = 'privacy-policy' | 'terms' | 'delete-account'

const en: Record<LegalSlug, LegalDoc> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    lead: 'How the {app} Android app and this website collect, use, share and protect personal data, including face data.',
    sections: [
      {
        heading: 'Who we are',
        body: '{app} is provided by {company}, {address} ("we", "us"). You can contact us at {email}. This policy covers the {app} Android attendance app and this website.',
      },
      {
        heading: 'Who is responsible for your data',
        body: 'A workplace (your employer) uses {app} to record its staff attendance. The workplace decides whose attendance is recorded and why, so for employee data it is responsible as the data fiduciary under India\'s Digital Personal Data Protection Act, 2023, and we process that data on its behalf. For admin accounts and this website, we are responsible.',
      },
      {
        heading: 'Data we collect',
        items: [
          'Admin accounts: name, email address, password or Google sign-in, and your organisation, office and door names.',
          'Employee details: name, email address and the workplace they belong to.',
          'Face data: an encrypted face template made from the face scan, described below. We never save face photos.',
          'Attendance: check-in and check-out times, dates, and the door or device used.',
          'Location: the workplace boundary an admin saves and, if the admin turns on the boundary check, the device location when attendance is recorded.',
          'Device and technical data: device identifiers, app version and error logs.',
          'Website: a cookie that remembers your language, and IP addresses and request logs kept by our hosting provider.',
        ],
      },
      {
        heading: 'Face data',
        body: 'When an employee is enrolled, the camera checks for a live face and turns facial features into a biometric template, a set of numbers. We never save the photo or any image of the face: the camera picture is used only to make the template and is then discarded. Only the template is kept, and it is always stored encrypted. Templates are stored on the workplace\'s devices for matching. A primary template, the employee\'s details and attendance records sync to our server so other authorised devices of the same workplace can recognise them. We use face data only to record attendance for that workplace. We never sell it, never use it for advertising and never use it to train AI models. The workplace must get each employee\'s consent before enrolling their face and offer another way to record attendance to anyone who does not consent.',
      },
      {
        heading: 'How we use data',
        items: [
          'To run the app: sign-in, face matching, attendance records, sync between devices and reports.',
          'To keep accounts and devices secure and prevent misuse.',
          'To answer support and privacy requests.',
          'To meet legal obligations.',
        ],
      },
      {
        heading: 'Who we share it with',
        items: [
          'Authorised admins and devices of the same workplace.',
          'Service providers who run the service for us and may use the data only for that: Vercel (website hosting), Google (sign-in, if you choose it) and {providers}.',
          'Authorities, when the law requires it.',
        ],
        body: 'We do not sell personal data or share it for advertising.',
      },
      {
        heading: 'App diagnostics and usage',
        body: 'When monitoring is enabled, Google Firebase receives crash reports, app activity, performance timings, installation identifiers, device, network, battery and camera details, and scan outcome categories to help us find errors and improve the app. Crash reports can include coded references to an admin or registered device, office and organisation so support can trace issues. We exclude face images, biometric templates, employee names and passwords from custom monitoring events.',
      },
      {
        heading: 'App permissions',
        items: [
          'Camera: to scan faces for enrolment and check-in.',
          'Location: to save a workplace boundary and, if turned on, check attendance happens inside it.',
          'Files: to save or share Excel attendance reports.',
          'Internet: to sync data and sign in.',
        ],
      },
      {
        heading: 'Where data is stored and how it is protected',
        body: 'Our servers and backups are in {serverRegion}. Data is encrypted in transit, face templates are also encrypted wherever they are stored, and access is limited to authorised people. Admins should protect their devices and any reports they download, which are outside our control once saved.',
      },
      {
        heading: 'How long we keep data',
        items: [
          'Employee details, face templates and attendance: while the workplace uses {app}. When an admin removes an employee, their data is deleted from our server within {deleteDays} days.',
          'Admin accounts and organisations: until deleted. See Delete Account. Deletion is completed within {deleteDays} days of the request.',
          'Backups: deleted data is removed from backups within {backupDays} days.',
          'Server logs: {logDays} days.',
          'We may keep data longer only when the law requires it, and only for that purpose.',
        ],
      },
      {
        heading: 'Your rights',
        body: 'You can ask to see, correct or erase your personal data, withdraw consent, and nominate someone to act for you. Employees should first contact their workplace admin, who controls their data; we will help the workplace act on the request. We reply to requests and complaints within {replyDays} days. If you are not satisfied, you can complain to the Data Protection Board of India.',
      },
      {
        heading: 'Grievance officer',
        body: '{grievanceOfficer}, {company}, {address}. Email: {email}.',
      },
      {
        heading: 'Children',
        body: '{app} is for workplaces and is not meant for anyone under 18. Workplaces must not enrol children.',
      },
      {
        heading: 'Data breaches',
        body: 'If a breach affects personal data, we will tell the affected workplaces and the Data Protection Board as the law requires, and say what we are doing about it.',
      },
      {
        heading: 'Changes to this policy',
        body: 'We will update the date at the top when this policy changes, and tell admins in the app or by email before an important change takes effect.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    lead: 'The rules for using the {app} Android app and this website.',
    sections: [
      {
        heading: 'Agreement',
        body: '{app} is provided by {company}, {address}. By creating an account or using {app}, you agree to these terms and to the Privacy Policy. If you use {app} for an organisation, you confirm you are allowed to accept these terms for it.',
      },
      {
        heading: 'Who can use {app}',
        body: 'Admin accounts are for adults acting for a workplace. You must be 18 or older.',
      },
      {
        heading: 'Workplace responsibilities',
        items: [
          'Only manage accounts and devices you are authorised to use.',
          'Before enrolling anyone, explain how face data is stored and shared, get their consent, and offer another way to record attendance if they do not consent.',
          'Follow the laws that apply to your workplace, including labour and data protection laws.',
          'Remove employees who leave, so their data does not stay longer than needed.',
        ],
      },
      {
        heading: 'Acceptable use',
        items: [
          'Never enrol a person without consent, or enrol one person under another\'s name.',
          'Never use {app} to watch people outside work attendance.',
          'Never share admin logins, copy or reverse-engineer the app, or try to break its security.',
        ],
      },
      {
        heading: 'Accuracy and pay',
        body: 'Face matches can be wrong and offline entries may sync later. Review disputed or missing entries with the employee before using reports for payroll. The app does not calculate salaries.',
      },
      {
        heading: 'Account security',
        body: 'Use strong, unique passwords, limit who can see employee records, and tell us at {email} about any unauthorised use.',
      },
      {
        heading: 'Free for life',
        body: 'Workplaces that join during early access can use attendance tracking free for as long as {app} is offered. We may add optional paid features later, but we will not charge for features you already use for free without your agreement.',
      },
      {
        heading: 'Your data',
        body: 'Your workplace owns its data. We handle it as the Privacy Policy describes, and you can export attendance reports at any time.',
      },
      {
        heading: 'Service availability',
        body: 'We work to keep {app} running, but it may sometimes be unavailable or change. We will try to give notice before removing a feature you rely on.',
      },
      {
        heading: 'Liability',
        body: '{app} is provided as it is. As far as the law allows, we are not responsible for indirect losses, lost profits or payroll decisions made from reports, and our total liability for any claim is limited to the amount you paid us in the 12 months before it. Nothing here limits rights you have by law.',
      },
      {
        heading: 'Indemnity',
        body: 'You agree to cover our costs if a claim arises because your workplace enrolled people without consent or otherwise broke these terms or the law.',
      },
      {
        heading: 'Suspending or closing accounts',
        body: 'You can delete your account at any time. We may suspend or close an account that breaks these terms or the law, and will tell you why unless the law prevents it.',
      },
      {
        heading: 'Ownership',
        body: '{app}, its app, website and name belong to {company}. These terms do not give you any rights to them beyond using the service.',
      },
      {
        heading: 'Law and disputes',
        body: 'These terms are governed by the laws of India. Disputes go to the courts of {courtCity}. If the Gujarati and English versions differ, the English version applies.',
      },
      {
        heading: 'Changes and contact',
        body: 'We will update the date at the top when these terms change and tell admins before an important change takes effect. Questions: {email}.',
      },
    ],
  },
  'delete-account': {
    title: 'Delete Account',
    lead: 'How to delete your {app} account and data, in the app or by asking us. Uninstalling the app does not delete anything.',
    sections: [
      {
        heading: 'In the Android app',
        body: 'Sign in as admin. Open Settings and tap the pencil next to your name. In Edit profile, tap Delete account. Check the email address before confirming. This deletes your admin account and signs you out, and cannot be undone.',
      },
      {
        heading: 'Without the app',
        body: 'Email {email} from the address you registered with. Give your organisation name and say what to delete: your admin account only, your whole organisation and all its data, or one employee\'s data. We may ask you to confirm your identity. Never send passwords, codes or face photos.',
      },
      {
        heading: 'What we delete',
        items: [
          'Admin account: your name, email address and sign-in details.',
          'Whole organisation: also its offices, doors and devices, every employee\'s details and face templates, and all attendance records.',
          'One employee: their details, face templates and attendance records.',
        ],
      },
      {
        heading: 'When',
        body: 'We complete deletion within {deleteDays} days of the request and confirm by email. Deleted data is removed from backups within {backupDays} days. Face templates stored on a workplace device are removed the next time that device syncs.',
      },
      {
        heading: 'What may be kept',
        body: 'We keep data longer only when the law requires it, and only for that purpose. Excel reports a workplace has already downloaded are held by that workplace, not by us.',
      },
      {
        heading: 'Employees',
        body: 'To remove your profile and face data, ask your workplace admin. They can open Employees, select your name and confirm deletion. If your workplace does not respond, email us and we will help.',
      },
    ],
  },
}

const gu: Record<LegalSlug, LegalDoc> = {
  'privacy-policy': {
    title: 'ગોપનીયતા નીતિ',
    lead: '{app} એન્ડ્રોઇડ એપ અને આ વેબસાઇટ ચહેરાના ડેટા સહિતનો વ્યક્તિગત ડેટા કેવી રીતે મેળવે છે, વાપરે છે, શેર કરે છે અને સુરક્ષિત રાખે છે.',
    sections: [
      {
        heading: 'અમે કોણ છીએ',
        body: '{app} સેવા {company}, {address} ("અમે") દ્વારા આપવામાં આવે છે. અમારો સંપર્ક {email} પર કરો. આ નીતિ {app} એન્ડ્રોઇડ હાજરી એપ અને આ વેબસાઇટને લાગુ પડે છે.',
      },
      {
        heading: 'તમારા ડેટાની જવાબદારી કોની',
        body: 'કાર્યસ્થળ (તમારો નોકરીદાતા) તેના સ્ટાફની હાજરી નોંધવા {app} વાપરે છે. કોની હાજરી અને શા માટે નોંધવી તે કાર્યસ્થળ નક્કી કરે છે, તેથી કર્મચારીઓના ડેટા માટે ભારતના ડિજિટલ પર્સનલ ડેટા પ્રોટેક્શન એક્ટ, 2023 હેઠળ કાર્યસ્થળ ડેટા ફિડ્યુશરી તરીકે જવાબદાર છે, અને અમે તેના વતી તે ડેટા સંભાળીએ છીએ. એડમિન ખાતાં અને આ વેબસાઇટ માટે અમે જવાબદાર છીએ.',
      },
      {
        heading: 'અમે કયો ડેટા લઈએ છીએ',
        items: [
          'એડમિન ખાતું: નામ, ઈમેલ, પાસવર્ડ અથવા Google લૉગ ઇન, અને તમારી સંસ્થા, ઑફિસ અને દરવાજાનાં નામ.',
          'કર્મચારીની વિગતો: નામ, ઈમેલ અને તેઓ કયા કાર્યસ્થળના છે.',
          'ચહેરાનો ડેટા: ફેસ સ્કેનમાંથી બનેલો એન્ક્રિપ્ટેડ ચહેરાનો નમૂનો, જેની વિગત નીચે છે. અમે ચહેરાના ફોટો ક્યારેય સાચવતા નથી.',
          'હાજરી: પ્રવેશ અને બહાર જવાનો સમય, તારીખ, અને વપરાયેલ દરવાજો કે ડિવાઇસ.',
          'લોકેશન: એડમિને સાચવેલી કાર્યસ્થળની હદ, અને જો એડમિન હદની તપાસ ચાલુ કરે તો હાજરી નોંધતી વખતે ડિવાઇસનું લોકેશન.',
          'ડિવાઇસ અને ટેક્નિકલ ડેટા: ડિવાઇસ ઓળખ, એપનું વર્ઝન અને ભૂલના લૉગ.',
          'વેબસાઇટ: તમારી ભાષા યાદ રાખતી કૂકી, અને હોસ્ટિંગ કંપની રાખે છે તે IP સરનામાં અને રિક્વેસ્ટ લૉગ.',
        ],
      },
      {
        heading: 'ચહેરાનો ડેટા',
        body: 'કર્મચારીની નોંધણી વખતે કૅમેરા જીવંત ચહેરો તપાસે છે અને ચહેરાનાં લક્ષણોને બાયોમેટ્રિક નમૂનામાં, એટલે કે આંકડાઓના સમૂહમાં, ફેરવે છે. અમે ચહેરાનો ફોટો કે કોઈ છબી ક્યારેય સાચવતા નથી: કૅમેરાની છબી માત્ર નમૂનો બનાવવા વપરાય છે અને પછી કાઢી નખાય છે. માત્ર નમૂનો જ રાખવામાં આવે છે, અને તે હંમેશાં એન્ક્રિપ્ટેડ રૂપે સચવાય છે. મેળ કરવા માટે નમૂના કાર્યસ્થળનાં ડિવાઇસ પર સચવાય છે. મુખ્ય નમૂનો, કર્મચારીની વિગતો અને હાજરી અમારા સર્વર પર સિંક થાય છે, જેથી તે જ કાર્યસ્થળનાં બીજાં અધિકૃત ડિવાઇસ તેમને ઓળખી શકે. અમે ચહેરાનો ડેટા માત્ર તે કાર્યસ્થળની હાજરી નોંધવા વાપરીએ છીએ. અમે તેને ક્યારેય વેચતા નથી, જાહેરાત માટે વાપરતા નથી કે AI મૉડલ તાલીમ માટે વાપરતા નથી. કોઈનો ચહેરો નોંધતાં પહેલાં કાર્યસ્થળે તેમની સંમતિ લેવી જોઈએ, અને સંમતિ ન આપનારને હાજરી નોંધવાનો બીજો રસ્તો આપવો જોઈએ.',
      },
      {
        heading: 'અમે ડેટા શા માટે વાપરીએ છીએ',
        items: [
          'એપ ચલાવવા: લૉગ ઇન, ચહેરાનો મેળ, હાજરી, ડિવાઇસ વચ્ચે સિંક અને રિપોર્ટ.',
          'ખાતાં અને ડિવાઇસ સુરક્ષિત રાખવા અને દુરુપયોગ રોકવા.',
          'મદદ અને ગોપનીયતાની વિનંતીઓનો જવાબ આપવા.',
          'કાયદાકીય જવાબદારીઓ પૂરી કરવા.',
        ],
      },
      {
        heading: 'અમે કોની સાથે શેર કરીએ છીએ',
        items: [
          'તે જ કાર્યસ્થળના અધિકૃત એડમિન અને ડિવાઇસ.',
          'અમારા વતી સેવા ચલાવતી કંપનીઓ, જે ડેટા માત્ર તે કામ માટે વાપરી શકે: Vercel (વેબસાઇટ હોસ્ટિંગ), Google (જો તમે પસંદ કરો તો લૉગ ઇન) અને {providers}.',
          'કાયદો માગે ત્યારે સરકારી સત્તાધિકારીઓ.',
        ],
        body: 'અમે વ્યક્તિગત ડેટા વેચતા નથી અને જાહેરાત માટે શેર કરતા નથી.',
      },
      {
        heading: 'ઍપનો ઉપયોગ અને ભૂલોની તપાસ',
        body: 'મોનિટરિંગ ચાલુ હોય ત્યારે ભૂલો શોધવા અને ઍપ સુધારવા માટે Google Firebase ને ક્રૅશ રિપોર્ટ, ઍપના ઉપયોગની માહિતી, પ્રક્રિયામાં લાગતો સમય, ઇન્સ્ટોલેશનની ઓળખ, ઉપકરણ, નેટવર્ક, બૅટરી અને કૅમેરાની વિગતો તથા સ્કૅનના પરિણામનો પ્રકાર મોકલાય છે. સમસ્યા શોધવા માટે ક્રૅશ રિપોર્ટમાં એડમિન અથવા નોંધાયેલા ઉપકરણ, ઑફિસ અને સંસ્થાની કોડમાં ફેરવેલી ઓળખ હોઈ શકે છે. અમે મોનિટરિંગ માટે બનાવેલી ઇવેન્ટમાં ચહેરાના ફોટા, બાયોમેટ્રિક નમૂના, કર્મચારીનાં નામ કે પાસવર્ડ મોકલતા નથી.',
      },
      {
        heading: 'એપની પરવાનગીઓ',
        items: [
          'કૅમેરા: નોંધણી અને હાજરી માટે ચહેરો સ્કેન કરવા.',
          'લોકેશન: કાર્યસ્થળની હદ સાચવવા અને, ચાલુ હોય તો, હાજરી હદની અંદર નોંધાય છે તે તપાસવા.',
          'ફાઇલો: એક્સેલ હાજરી રિપોર્ટ સાચવવા કે શેર કરવા.',
          'ઇન્ટરનેટ: ડેટા સિંક કરવા અને લૉગ ઇન કરવા.',
        ],
      },
      {
        heading: 'ડેટા ક્યાં રહે છે અને કેવી રીતે સુરક્ષિત છે',
        body: 'અમારા સર્વર અને બૅકઅપ {serverRegion}માં છે. મોકલતી વખતે ડેટા એન્ક્રિપ્ટેડ રહે છે, ચહેરાના નમૂના જ્યાં પણ સચવાય ત્યાં એન્ક્રિપ્ટેડ રહે છે, અને માત્ર અધિકૃત લોકો જ તે જોઈ શકે છે. એડમિને પોતાનાં ડિવાઇસ અને ડાઉનલોડ કરેલા રિપોર્ટ સુરક્ષિત રાખવા જોઈએ; સાચવ્યા પછી તે અમારા નિયંત્રણમાં નથી.',
      },
      {
        heading: 'અમે ડેટા કેટલો સમય રાખીએ છીએ',
        items: [
          'કર્મચારીની વિગતો, ચહેરાના નમૂના અને હાજરી: કાર્યસ્થળ {app} વાપરે ત્યાં સુધી. એડમિન કર્મચારીને દૂર કરે ત્યારે {deleteDays} દિવસમાં તેમનો ડેટા અમારા સર્વર પરથી ડિલીટ થાય છે.',
          'એડમિન ખાતાં અને સંસ્થાઓ: ડિલીટ થાય ત્યાં સુધી. ‘ખાતું ડિલીટ કરો’ પેજ જુઓ. વિનંતીના {deleteDays} દિવસમાં ડિલીટ પૂરું થાય છે.',
          'બૅકઅપ: ડિલીટ થયેલો ડેટા {backupDays} દિવસમાં બૅકઅપમાંથી પણ દૂર થાય છે.',
          'સર્વર લૉગ: {logDays} દિવસ.',
          'કાયદો માગે ત્યારે જ, અને માત્ર તે હેતુ માટે, અમે ડેટા વધુ સમય રાખી શકીએ.',
        ],
      },
      {
        heading: 'તમારા અધિકારો',
        body: 'તમે તમારો વ્યક્તિગત ડેટા જોવા, સુધારવા કે ડિલીટ કરવા, સંમતિ પાછી ખેંચવા, અને તમારા વતી કામ કરવા કોઈને નિયુક્ત કરવા કહી શકો છો. કર્મચારીઓએ પહેલાં તેમના કાર્યસ્થળના એડમિનનો સંપર્ક કરવો, કારણ કે તેમનો ડેટા તેમના નિયંત્રણમાં છે; અમે કાર્યસ્થળને વિનંતી પૂરી કરવામાં મદદ કરીશું. અમે વિનંતી અને ફરિયાદનો જવાબ {replyDays} દિવસમાં આપીએ છીએ. સંતોષ ન થાય તો તમે ભારતના ડેટા પ્રોટેક્શન બોર્ડને ફરિયાદ કરી શકો છો.',
      },
      {
        heading: 'ફરિયાદ અધિકારી',
        body: '{grievanceOfficer}, {company}, {address}. ઈમેલ: {email}.',
      },
      {
        heading: 'બાળકો',
        body: '{app} કાર્યસ્થળો માટે છે અને 18 વર્ષથી નાની વ્યક્તિ માટે નથી. કાર્યસ્થળોએ બાળકોની નોંધણી કરવી નહીં.',
      },
      {
        heading: 'ડેટા ભંગ',
        body: 'જો કોઈ ભંગથી વ્યક્તિગત ડેટાને અસર થાય, તો અમે કાયદા મુજબ અસરગ્રસ્ત કાર્યસ્થળો અને ડેટા પ્રોટેક્શન બોર્ડને જાણ કરીશું અને શું પગલાં લઈએ છીએ તે જણાવીશું.',
      },
      {
        heading: 'આ નીતિમાં ફેરફાર',
        body: 'નીતિ બદલાય ત્યારે ઉપરની તારીખ બદલીશું, અને મહત્ત્વનો ફેરફાર લાગુ થાય તે પહેલાં એડમિનને એપમાં કે ઈમેલથી જાણ કરીશું.',
      },
    ],
  },
  terms: {
    title: 'નિયમો અને શરતો',
    lead: '{app} એન્ડ્રોઇડ એપ અને આ વેબસાઇટ વાપરવાના નિયમો.',
    sections: [
      {
        heading: 'કરાર',
        body: '{app} સેવા {company}, {address} દ્વારા આપવામાં આવે છે. ખાતું બનાવીને કે {app} વાપરીને તમે આ શરતો અને ગોપનીયતા નીતિ સ્વીકારો છો. જો તમે કોઈ સંસ્થા માટે {app} વાપરો છો, તો તમે ખાતરી આપો છો કે તેના વતી આ શરતો સ્વીકારવાનો તમને અધિકાર છે.',
      },
      {
        heading: '{app} કોણ વાપરી શકે',
        body: 'એડમિન ખાતાં કાર્યસ્થળ વતી કામ કરતા પુખ્ત લોકો માટે છે. તમારી ઉંમર 18 વર્ષ કે વધુ હોવી જોઈએ.',
      },
      {
        heading: 'કાર્યસ્થળની જવાબદારીઓ',
        items: [
          'જે ખાતાં અને ડિવાઇસ વાપરવાનો તમને અધિકાર હોય તે જ સંભાળો.',
          'કોઈની નોંધણી કરતાં પહેલાં ચહેરાનો ડેટા કેવી રીતે સચવાય અને શેર થાય છે તે સમજાવો, તેમની સંમતિ લો, અને સંમતિ ન આપે તો હાજરી નોંધવાનો બીજો રસ્તો આપો.',
          'તમારા કાર્યસ્થળને લાગુ પડતા શ્રમ અને ડેટા સુરક્ષાના કાયદા સહિતના કાયદાનું પાલન કરો.',
          'નોકરી છોડનાર કર્મચારીઓને દૂર કરો, જેથી તેમનો ડેટા જરૂર કરતાં વધુ સમય ન રહે.',
        ],
      },
      {
        heading: 'માન્ય ઉપયોગ',
        items: [
          'સંમતિ વગર કોઈની નોંધણી કરશો નહીં, કે એક વ્યક્તિને બીજાના નામે નોંધશો નહીં.',
          'કામની હાજરી સિવાય લોકો પર નજર રાખવા {app} વાપરશો નહીં.',
          'એડમિન લૉગ ઇન શેર કરશો નહીં, એપની નકલ કે રિવર્સ એન્જિનિયરિંગ કરશો નહીં, કે તેની સુરક્ષા તોડવાનો પ્રયાસ કરશો નહીં.',
        ],
      },
      {
        heading: 'ચોકસાઈ અને પગાર',
        body: 'ચહેરાનો મેળ ખોટો પડી શકે છે અને ઑફલાઇન નોંધો મોડી સિંક થઈ શકે છે. પગાર માટે રિપોર્ટ વાપરતાં પહેલાં વિવાદિત કે ખૂટતી નોંધો કર્મચારી સાથે તપાસો. એપ પગારની ગણતરી કરતી નથી.',
      },
      {
        heading: 'ખાતાની સુરક્ષા',
        body: 'મજબૂત અને અલગ પાસવર્ડ વાપરો, કર્મચારીઓની વિગતો કોણ જોઈ શકે તે મર્યાદિત રાખો, અને કોઈ અનધિકૃત ઉપયોગની જાણ {email} પર કરો.',
      },
      {
        heading: 'આજીવન મફત',
        body: 'શરૂઆતના સમયમાં જોડાતાં કાર્યસ્થળો, {app} ઉપલબ્ધ રહે ત્યાં સુધી હાજરીની સુવિધા મફત વાપરી શકે છે. ભવિષ્યમાં અમે વૈકલ્પિક પેઇડ સુવિધાઓ ઉમેરી શકીએ, પણ તમે મફત વાપરો છો તે સુવિધાઓ માટે તમારી સંમતિ વગર ચાર્જ લઈશું નહીં.',
      },
      {
        heading: 'તમારો ડેટા',
        body: 'કાર્યસ્થળનો ડેટા કાર્યસ્થળની માલિકીનો છે. અમે ગોપનીયતા નીતિ મુજબ તેને સંભાળીએ છીએ, અને તમે ગમે ત્યારે હાજરી રિપોર્ટ ડાઉનલોડ કરી શકો છો.',
      },
      {
        heading: 'સેવાની ઉપલબ્ધતા',
        body: 'અમે {app} ચાલુ રાખવા પ્રયત્ન કરીએ છીએ, પણ ક્યારેક તે બંધ રહે કે બદલાય એવું બની શકે. તમે જે સુવિધા પર આધાર રાખો છો તે દૂર કરતાં પહેલાં જાણ કરવાનો પ્રયત્ન કરીશું.',
      },
      {
        heading: 'જવાબદારીની મર્યાદા',
        body: '{app} જેમ છે તેમ આપવામાં આવે છે. કાયદો મંજૂરી આપે ત્યાં સુધી, પરોક્ષ નુકસાન, ગુમાવેલો નફો કે રિપોર્ટ પરથી લીધેલા પગારના નિર્ણયો માટે અમે જવાબદાર નથી, અને કોઈ પણ દાવા માટે અમારી કુલ જવાબદારી, દાવા પહેલાંના 12 મહિનામાં તમે અમને ચૂકવેલી રકમ સુધી મર્યાદિત છે. કાયદાથી મળતા તમારા અધિકારો આનાથી ઓછા થતા નથી.',
      },
      {
        heading: 'નુકસાન ભરપાઈ',
        body: 'જો તમારા કાર્યસ્થળે સંમતિ વગર લોકોની નોંધણી કરી હોય, કે આ શરતો કે કાયદાનો ભંગ કર્યો હોય અને તેના કારણે દાવો થાય, તો તેનો ખર્ચ તમે ભોગવશો.',
      },
      {
        heading: 'ખાતું સ્થગિત કે બંધ કરવું',
        body: 'તમે ગમે ત્યારે તમારું ખાતું ડિલીટ કરી શકો છો. આ શરતો કે કાયદાનો ભંગ કરતું ખાતું અમે સ્થગિત કે બંધ કરી શકીએ, અને કાયદો રોકે નહીં ત્યાં સુધી કારણ જણાવીશું.',
      },
      {
        heading: 'માલિકી',
        body: '{app}, તેની એપ, વેબસાઇટ અને નામ {company}ની માલિકીનાં છે. આ શરતો તમને સેવા વાપરવા સિવાય તેના પર કોઈ અધિકાર આપતી નથી.',
      },
      {
        heading: 'કાયદો અને વિવાદ',
        body: 'આ શરતો ભારતના કાયદા હેઠળ છે. વિવાદ {courtCity}ની અદાલતોમાં ચાલશે. ગુજરાતી અને અંગ્રેજી આવૃત્તિમાં ફરક હોય તો અંગ્રેજી આવૃત્તિ માન્ય ગણાશે.',
      },
      {
        heading: 'ફેરફાર અને સંપર્ક',
        body: 'શરતો બદલાય ત્યારે ઉપરની તારીખ બદલીશું, અને મહત્ત્વનો ફેરફાર લાગુ થાય તે પહેલાં એડમિનને જાણ કરીશું. પ્રશ્નો માટે: {email}.',
      },
    ],
  },
  'delete-account': {
    title: 'ખાતું ડિલીટ કરો',
    lead: 'એપમાંથી કે અમને વિનંતી કરીને તમારું {app} ખાતું અને ડેટા કેવી રીતે ડિલીટ કરવો. એપ અનઇન્સ્ટોલ કરવાથી કંઈ ડિલીટ થતું નથી.',
    sections: [
      {
        heading: 'એન્ડ્રોઇડ એપમાં',
        body: 'એડમિન તરીકે લૉગ ઇન કરો. સેટિંગ્સમાં તમારા નામની બાજુમાં પેન્સિલ પર ટૅપ કરો. ‘પ્રોફાઇલ સંપાદિત કરો’માં ‘ખાતું ડિલીટ કરો’ દબાવો. પુષ્ટિ કરતાં પહેલાં ઈમેલ તપાસો. આથી તમારું એડમિન ખાતું ડિલીટ થાય છે અને તમે લૉગ આઉટ થાઓ છો; આ પાછું ફેરવી શકાતું નથી.',
      },
      {
        heading: 'એપ વગર',
        body: 'તમે જે ઈમેલથી નોંધણી કરી હતી તેનાથી {email} પર ઈમેલ કરો. સંસ્થાનું નામ લખો અને શું ડિલીટ કરવું છે તે જણાવો: માત્ર તમારું એડમિન ખાતું, આખી સંસ્થા અને તેનો બધો ડેટા, કે એક કર્મચારીનો ડેટા. અમે તમારી ઓળખની પુષ્ટિ માગી શકીએ. પાસવર્ડ, કોડ કે ચહેરાના ફોટો ક્યારેય મોકલશો નહીં.',
      },
      {
        heading: 'અમે શું ડિલીટ કરીએ છીએ',
        items: [
          'એડમિન ખાતું: તમારું નામ, ઈમેલ અને લૉગ ઇનની વિગતો.',
          'આખી સંસ્થા: તે ઉપરાંત તેની ઑફિસો, દરવાજા અને ડિવાઇસ, દરેક કર્મચારીની વિગતો અને ચહેરાના નમૂના, અને બધી હાજરી.',
          'એક કર્મચારી: તેમની વિગતો, ચહેરાના નમૂના અને હાજરી.',
        ],
      },
      {
        heading: 'ક્યારે',
        body: 'વિનંતીના {deleteDays} દિવસમાં અમે ડિલીટ પૂરું કરીએ છીએ અને ઈમેલથી પુષ્ટિ કરીએ છીએ. ડિલીટ થયેલો ડેટા {backupDays} દિવસમાં બૅકઅપમાંથી પણ દૂર થાય છે. કાર્યસ્થળના ડિવાઇસ પર સચવાયેલા ચહેરાના નમૂના તે ડિવાઇસ ફરી સિંક થાય ત્યારે દૂર થાય છે.',
      },
      {
        heading: 'શું રહી શકે',
        body: 'કાયદો માગે ત્યારે જ, અને માત્ર તે હેતુ માટે, અમે ડેટા વધુ સમય રાખીએ છીએ. કાર્યસ્થળે પહેલેથી ડાઉનલોડ કરેલા એક્સેલ રિપોર્ટ તે કાર્યસ્થળ પાસે રહે છે, અમારી પાસે નહીં.',
      },
      {
        heading: 'કર્મચારીઓ',
        body: 'તમારી પ્રોફાઇલ અને ચહેરાનો ડેટા દૂર કરવા તમારા કાર્યસ્થળના એડમિનને કહો. તેઓ ‘કર્મચારીઓ’માં તમારું નામ પસંદ કરીને ડિલીટ કરવાની પુષ્ટિ કરી શકે છે. કાર્યસ્થળ જવાબ ન આપે તો અમને ઈમેલ કરો, અમે મદદ કરીશું.',
      },
    ],
  },
}

export const legal: Record<Language, Record<LegalSlug, LegalDoc>> = { en, gu }
