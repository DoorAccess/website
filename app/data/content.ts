type Translate = (gu: string, en: string) => string

export function story(t: Translate) {
  return [
    {
      screen: 'dashboard',
      label: t('અત્યારે જોડાઓ, આજીવન મફત વાપરો', 'Free forever for early users'),
      title: t('હજુ પણ રજિસ્ટરમાં', 'Still taking attendance'),
      second: t('હાજરી લખો છો?', 'on paper?'),
      bold: t('હવે હાજરી મોબાઇલમાં રાખો.', 'Use your phone.'),
      body: t('ફેસ સ્કેનથી હાજરી નોંધો, આજે કોણ હાજર છે તે જુઓ અને મહિનાના અંતે પગારની ગણતરી માટે રિપોર્ટ મેળવો.', 'Record attendance with a face scan, see who’s in today and download a report for payday.'),
    },
    {
      screen: 'employees',
      label: t('કર્મચારીઓ', 'Employee list'),
      title: t('બધા કર્મચારીઓનાં નામ', 'All your employees,'),
      bold: t('એક જ યાદીમાં.', 'in one list.'),
      body: t('નવા કર્મચારી જોડાય ત્યારે તેમની વિગતો ઉમેરો. પછી નામ કે ઈમેલથી તેમને શોધો અને જરૂર પડે ત્યારે વિગતો સુધારો.', 'Add an employee when they join your factory. Search by name or email whenever you need to update their details.'),
      points: [t('દરરોજ નામ લખવાની જરૂર નથી', 'Enter each name once'), t('નવા કર્મચારીને ઉમેરવા + દબાવો', 'Tap + to add a new employee')],
    },
    {
      screen: 'scan',
      label: t('ફેસ સ્કેન', 'Face registration'),
      title: t('એક વાર ચહેરો', 'Register each face'),
      bold: t('નોંધાવો.', 'once.'),
      body: t('કર્મચારીને સમજાવો કે ફેસ સ્કેનનો ઉપયોગ કેવી રીતે થશે. તેમની સંમતિ લઈને સ્ક્રીન પરની સૂચના પ્રમાણે પાંચ દિશામાં ચહેરો સ્કેન કરો.', 'Explain how face check-in works and ask the employee for consent. Follow the prompts to capture five views of the same face.'),
      points: [t('પૂરતા પ્રકાશમાં સીધા કેમેરા સામે જુઓ', 'Start facing the camera in even light'), t('પછી ડાબે, જમણે, ઉપર અને નીચે જુઓ', 'Then look left, right, up and down')],
    },
    {
      screen: 'device',
      label: t('રોજની હાજરી', 'Daily attendance'),
      title: t('આવતી ને જતી વખતે', 'Arriving or leaving?'),
      bold: t('કેમેરા સામે જુઓ.', 'Look at the camera.'),
      body: t('પ્રવેશદ્વાર પર રાખેલા ફોન સામે એક સમયે એક વ્યક્તિ ઊભી રહે. લીલી સ્ક્રીન પર પોતાનું નામ અને પ્રવેશ કે બહાર જવાની નોંધ ચકાસે.', 'At the entrance, employees stand in front of the phone one at a time. The green screen confirms their name and whether they checked in or out.'),
    },
    {
      screen: 'dashboard',
      label: t('આજની હાજરી', 'Today’s headcount'),
      title: t('આજે કેટલા કર્મચારીઓ', 'How many employees'),
      bold: t('હાજર છે?', 'are present today?'),
      body: t('આ ઉદાહરણમાં 50માંથી 42 કર્મચારીઓ હાજર છે, 3 નીકળી ગયા છે અને 5ની હાજરી હજુ નોંધાઈ નથી. નામ પર દબાવીને વ્યક્તિની નોંધ જુઓ.', 'In this example, 42 of 50 employees are present, 3 have left and 5 haven’t checked in yet. Tap a name in the app to see individual records.'),
      points: [t('તારીખ બદલીને જૂની હાજરી જુઓ', 'Select a date to review earlier attendance'), t('સિંક થયા પછીની માહિતી જુઓ', 'Check the latest synced records')],
    },
    {
      screen: 'report',
      label: t('માસિક રિપોર્ટ', 'Monthly report'),
      title: t('પગાર માટેની હાજરી', 'Ready for payday?'),
      bold: t('એક્સેલમાં મેળવો.', 'Export to Excel.'),
      body: t('એડમિન તરીકે સમયગાળો પસંદ કરીને હાજરીનો રિપોર્ટ ડાઉનલોડ કરો. પગાર ગણતાં પહેલાં આવવા અને જવાના સમયની નોંધ ચકાસો.', 'Choose a period in the admin dashboard. Download the attendance report and check arrival and departure times before calculating wages.'),
      points: [t('દૈનિક, સાપ્તાહિક કે માસિક રિપોર્ટ', 'Daily, weekly or monthly reports'), t('પગારની ગણતરી તમે અલગથી કરો', 'Calculate wages separately using your own rates')],
    },
  ]
}

export function tour(t: Translate) {
  return [
    ['signup', t('એડમિન ખાતું બનાવો', 'Create your admin account'), t('ભાષા પસંદ કરો, સાઇન અપ કરો અને એડમિન તરીકે લૉગ ઇન કરો.', 'Choose a language, sign up and sign in as an admin.')],
    ['tree', t('ફેક્ટરીની વિગતો ઉમેરો', 'Set up your factory'), t('સંસ્થા, સ્થળ અને પ્રવેશદ્વાર ચકાસો. ડિવાઇસનું નામ અને પાસવર્ડ સુરક્ષિત રાખો.', 'Check the organisation, office and entrance. Save the device identifier and password securely.')],
    ['details', t('કર્મચારી ઉમેરો', 'Add an employee'), t('કર્મચારીઓની યાદીમાં + દબાવી નામ અને ઈમેલ ભરો.', 'Tap + in Employees and enter a name and email.')],
    ['scan', t('ચહેરો નોંધાવો', 'Enrol their face'), t('સંમતિ લીધા પછી પાંચેય દિશામાં સ્કેન પૂરું કરો.', 'With permission, complete all five guided poses.')],
    ['login', t('ડિવાઇસ લૉગ ઇન કરો', 'Sign in at the entrance'), t('હાજરી માટેના ફોનમાં ડિવાઇસનું નામ અને તેનો અલગ પાસવર્ડ વાપરો.', 'Use the saved device identifier and device password on the attendance phone.')],
    ['success', t('હાજરી ચકાસો', 'Confirm the first scan'), t('સ્કેન પછી નામ ચકાસો. સિંક થયા પછી એડમિન ખાતામાં નોંધ જુઓ.', 'Check the name after scanning. Once synced, review the record in the admin account.')],
  ] as const
}

export function questions(t: Translate) {
  return [
    [t('શું એપ હંમેશાં મફત રહેશે?', 'Will attendance stay free?'), t('શરૂઆતમાં જોડાતા વપરાશકર્તાઓ માટે હાજરીની સુવિધા આજીવન મફત રહેશે.', 'Attendance is free for life for early users who join during the introductory offer.')],
    [t('શું એપ ગુજરાતીમાં વાપરી શકું?', 'Can I use the app in Gujarati?'), t('હા. પહેલી વાર એપ ખોલો ત્યારે ગુજરાતી અથવા અંગ્રેજી પસંદ કરો.', 'Yes. Choose Gujarati or English when you first open the app.')],
    [t('શું એપ પગાર ગણે છે?', 'Does the app calculate wages?'), t('એડમિન હાજરીનો એક્સેલ રિપોર્ટ મેળવી શકે છે. પગાર, રજા અને ઓવરટાઇમની ગણતરી તમારા નિયમ પ્રમાણે અલગથી કરવી પડે છે.', 'Admins can export attendance to Excel. Apply your own wage, leave and overtime rules separately.')],
    [t('ઇન્ટરનેટ બંધ હોય તો શું થાય?', 'What if the connection drops?'), t('પહેલેથી સિંક થયેલા કર્મચારીઓની હાજરી ફોનમાં સચવાય છે. ઇન્ટરનેટ પાછું આવે ત્યારે સિંક તપાસો. રિપોર્ટ કાઢતાં પહેલાં બાકી નોંધો મોકલાઈ ગઈ છે તેની ખાતરી કરો.', 'The phone can record attendance locally for employees already synced to it. Check the sync status once connected and confirm pending entries have uploaded before exporting.')],
    [t('ડિવાઇસ લૉગ ઇન માટે કયો પાસવર્ડ વાપરવો?', 'Which password goes on the attendance phone?'), t('પ્રવેશદ્વાર માટે બનાવેલા ડિવાઇસનું નામ અને પાસવર્ડ વાપરો. એડમિનનો પાસવર્ડ ફક્ત સંચાલન માટે રાખો.', 'Enter the identifier and password assigned to that entrance device. Keep your admin password private.')],
    [t('ફેસ સ્કેન ન થાય તો શું કરવું?', 'What if a scan fails?'), t('ચહેરા પર પૂરતો પ્રકાશ રાખો અને એક જ વ્યક્તિ કેમેરા સામે ઊભી રહે. ફરી પ્રયાસ કરો. સમસ્યા રહે તો એડમિનને કર્મચારીની નોંધ અને સિંક ચકાસવા કહો.', 'Face the camera in even light, one person at a time, and try again. If it still fails, ask the admin to check the employee record and sync status.')],
    [t('રિપોર્ટ કેવી રીતે મેળવવો?', 'How do I get a report?'), t('એડમિનના હોમ પેજ પર નિકાસ દબાવો. દિવસ, અઠવાડિયું કે મહિનો પસંદ કરીને એક્સેલ ફાઇલ સાચવો.', 'On the admin home screen, tap Export, choose a day, week or month and save the Excel file.')],
  ] as const
}
