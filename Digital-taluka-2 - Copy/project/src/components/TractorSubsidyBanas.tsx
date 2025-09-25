import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FileText, Download, Eye, User, MapPin, Truck, Calendar, Building, Phone, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import DataDisplay from './DataDisplay';

interface FormData {
  farmerName: string;
  village: string;
  taluka: string;
  district: string;
  mobileNumber?: string;
  caste?: string;
  casteCertificate?: string;
  year: string;
  yojnaName?: string;
  ghatakName?: string;
  ikhedutNumber?: string;
  aadharNumber?: string;
  aadharAddress?: string;
  landSurveyNumber?: string;
  landArea?: string;
  landAreaHectares?: string;
  income?: string;
  incomeCardNumber?: string;
  additionalInfo?: string;
  ikhedutfarmerName?: string;
  jaminfarmerName?: string;
  adharfarmerName?: string;
}

interface TractorSubsidyBanasProps {
  onBack?: () => void;
}

const TractorSubsidyBanas: React.FC<TractorSubsidyBanasProps> = ({ onBack }) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [showForm, setShowForm] = useState(true);
  
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors }
  } = useForm<FormData>();

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    
    try {
      // Create a temporary div with the PDF content
      const formData = getValues();
      const pdfContent = document.createElement('div');
      pdfContent.style.width = '210mm';
      pdfContent.style.minHeight = '297mm';
      pdfContent.style.padding = '20mm';
      pdfContent.style.fontFamily = "'Noto Sans Gujarati', sans-serif";
      pdfContent.style.fontSize = '14px';
      pdfContent.style.lineHeight = '1.6';
      pdfContent.style.backgroundColor = 'white';
      pdfContent.style.color = 'black';
      pdfContent.style.position = 'absolute';
      pdfContent.style.left = '-8000px';
      pdfContent.style.top = '0';

      // Helper function to get field value or dotted line
      const getFieldValue = (value: string) => {
        return value && value.trim() ? `<strong>${value}</strong>` : '............................';
      };

      // First Page Content
      const firstPageContent= `
       <div style="text-align: center; margin-bottom: 40px;font-size:10.5pt;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="font-weight: bold; margin-bottom: 10px;font-size:12pt;">પાક રક્ષણ હેતુ ખેતરની ફરતે તાર ફેન્સિંગ બનાવવાની યોજના માટે સહાય દરખાસ્ત</h2>
            <h3 style="font-weight: bold; margin-bottom: 20px; font-size: 14px;">સાધનિક કાગળો ક્રમ પ્રમાણે રજુ કરવાનું ચેક લિસ્ટ</h3>
            <hr style="border: 1px solid #000; margin: 20px 0;">
          </div>


        <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
            <div style="text-align: left;">
                ઘટકનું નામ: ${getFieldValue(formData.ghatakName)}<br>
                યોજનાનું નામ: ${getFieldValue(formData.yojnaName)}<br>
                મો.નંબર: ${getFieldValue(formData.mobileNumber)}
            </div>
            <div style="text-align: left;">
                Khedut ID નંબર: ${getFieldValue(formData.ikhedutNumber)}<br>
                અરજદારનું નામ: ${getFieldValue(formData.farmerName)}<br>
                ગામ: ${getFieldValue(formData.village)},તાલુકા: ${getFieldValue(formData.taluka)},જીલ્લો: ${getFieldValue(formData.district)}
            </div>
             <div style="text-align: left;">
                વર્ષ: ${getFieldValue(formData.year)}<br>
            </div>
        </div>


          <table style="width: 100%; max-width: 170mm; border-collapse: collapse; margin: 20px auto; text-align: left;">
            <thead>
              <tr>
                <th style="border: 1px solid #000; padding: 8px; text-align: center; width: 50px; font-weight: bold;">અ.નં.</th>
                <th style="border: 1px solid #000; padding: 8px; text-align: center; font-weight: bold;">વિગત</th>
                <th style="border: 1px solid #000; padding: 8px; text-align: center; width: 80px; font-weight: bold;">હા/ ના</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૧</td>
                <td style="border: 1px solid #000; padding: 8px;">ખેડૂત દ્વારા સહાય મેળવવા કરેલ અરજીનું ફોરવર્ડિંગ પત્ર અને નિર્ધારિત સમયમર્યાદામાં અરજી કરેલ, સર્વે નંબરમાં અગાઉ લાભ મેળવેલ નથી તે બાબતે ગ્રામસેવકનું પ્રમાણપત્ર.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૨</td>
                <td style="border: 1px solid #000; padding: 8px;">પૂર્વ મંજૂરી પત્ર (અસલમાં).</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૩</td>
                <td style="border: 1px solid #000; padding: 8px;">ખેડૂત-એસેટના ફોટોગ્રાફ.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૪</td>
                <td style="border: 1px solid #000; padding: 8px;">ખેડૂત દ્વારા ડીલર પાસેથી ખરીદેલ સાધન સામગ્રીના GSTવાળા પાકા બીલ (ડીલર અને ખેડૂતની સહીવાળું).</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૫</td>
                <td style="border: 1px solid #000; padding: 8px;">નાણાં મળ્યા અંગે એડવાન્સ પાવતી.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૬</td>
                <td style="border: 1px solid #000; padding: 8px;">ખેડૂતે જૂથ લીડર દ્વારા બનાવેલ હોય તો સ્વઘોષણા પ્રમાણપત્ર.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૭</td>
                <td style="border: 1px solid #000; padding: 8px;">આધાર કાર્ડ સ્વપ્રમાણિત તથા કેન્સલ ચેક/બેંક એકાઉન્ટની વિગત દર્શાવતો પાસબુકની નકલ.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૮</td>
                <td style="border: 1px solid #000; padding: 8px;">પૂર્વ મંજૂરી મળ્યા બાદ 60 દિવસમાં કામગીરી પૂર્ણ કરેલ છે તેમજ અગાઉ સોલાર પાવર યુનિટ/કીટમાં નાણાંકીય સહાય આપવાની યોજના હેઠળ સહાય મેળવેલ નથી તે બાબતેનું કબુલાતનામું.</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">૯</td>
                <td style="border: 1px solid #000; padding: 8px;">જાતિનું પ્રમાણપત્ર (અ.જા./અ.જ.જા) ની પ્રમાણિત નકલ (લાગુ પડતું હોય તો).</td>
                <td style="border: 1px solid #000; padding: 8px;"></td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

      // Second Page Content
      const secondPageContent = `
         <div style="margin-bottom: 40px;font-size:10.5pt;">
    <header style="margin-bottom:8px;">
      <h3 style="margin:2px 0;text-align:center;font-weight:700;font-size:12pt;">પાક રક્ષણ હેતુ ખેતરની ફરતે તાર ફેન્સિંગ બનાવવાની યોજનામાં સહાય મેળવવા બાબત દરખાસ્ત તથા જરૂરી નમૂનો</h3>
    </header>

    <hr style="border:none;border-top:1px solid #333;margin:6px 0 14px;" />

    <!-- Applicant block centered-to-right -->
    <div style="margin-top:10px;;line-height:1.6;width:60%;margin-left:auto;margin-right:0;text-align:left;">
      <div style="margin-bottom:4px;"><b>અરજી નંબર:</b> ${getFieldValue(formData.ikhedutNumber)}</div>
      <div style="margin-bottom:4px;"><b>અરજદારનું નામ:</b> ${getFieldValue(formData.farmerName)}</div>
      <div style="margin-bottom:4px;"><b>ગામ:</b> ${getFieldValue(formData.village)}, <b>તાલુકો:</b> ${getFieldValue(formData.taluka)}, <b>જિલ્લો:</b> ${getFieldValue(formData.district)}</div>
      <div style="margin-bottom:4px;"><b>તારીખ:</b> </div>
      <div style="margin-bottom:4px;"><b>મોબાઈલ નંબર:</b> ${getFieldValue(formData.mobileNumber)}</div>
    </div>

    <div style="font-size:10.5pt;line-height:1.6;margin-top:12px;">
      <p style="margin:0 0 8px 0;"><b>પ્રતિશ્રી,</b><br>જિલ્લા કૃષિ અધિકારીશ્રી,<br>જિલ્લા પંચાયત, ${getFieldValue(formData.district)}</p>

      <p style="margin:10px 0 10px 0; text-indent:40px;"><b>વિષય:</b> વર્ષ ${getFieldValue(formData.year)}માં ${getFieldValue(formData.yojnaName)} યોજના અંતર્ગત ${getFieldValue(formData.ghatakName)} ઘટકમાં સહાય મેળવવા બાબત.</p>

<p style="margin:10px 0 10px 0; text-indent:40px;">સવિનય ઉપરોક્ત વિષય અનુસંધાને જણાવવાનું કે હું નીચે સહી કરનાર શ્રી.<strong>${getFieldValue(formData.farmerName)}</strong>, ગામ:<strong>${getFieldValue(formData.village)}</strong>,તાલુકો: <strong>${getFieldValue(formData.taluka)}</strong>,જિલ્લો: <strong>${getFieldValue(formData.district)}</strong> નો ${getFieldValue(formData.caste)} કેટેગરીના ${getFieldValue(formData.casteCertificate)} ખેડૂત ખાતેદાર છુ કે હું ખાતા નંબર -${getFieldValue(formData.khataNumber)} ની ${getFieldValue(formData.landnumber)} કે જમીન પૈકી કુ.મે. ખાતા મારા એક અરજદારોના દ્વારા <strong>${getFieldValue(formData.ghatakName)}</strong> ઘટકના સમાન હેતુ માટે લોખંડની કાંટાળી તારની વાડ બનાવવા માટે તથા સોલર ફેન્સિંગ બનાવવા માટે સોલાર પાવર યુનિટ કિટનો ખરીદીમાં નાણાકીય સહાય આપવાની યોજના હેઠળ અગાઉ સહાય મેળવેલ નથી તે અંગેની હું ખાત્રી આપું છું. યોજનાની શરતો અને બોલીઓ મને કબુલ મંજુર છે જે પાલન કરવા હું બંધાયેલ છું, છતાં જો ગેરરીતી જણાશે તો મને મળેલ સહાય સરકારમાં પરત કરવા હું બાંહેધરી આપું છું. તો મને આપેલ પૂર્વ મંજૂરી અન્વયે ઉપરોક્ત વિગતવાળા ઘટકની સહાયના સાધનિક કાગળો સહ દરખાસ્ત સામેલ છે જેની આગળની ઘટતી કાર્યવાહી કરી સહાય આપવા વિનંતિ છે. હું મારા આધારકાર્ડનો ઉપયોગ કરવા સંમતિ આપું છું.</p>  

      <!-- left and right inline on single row (signature area) -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;font-size:10.5pt;font-weight:700;">
        <div>સામલે- જરૂરી સાબિતી કાગળો</div>
        <div style="text-align:right;">
          <div style="border-top:1px solid #333;display:inline-block;padding-top:6px;">${getFieldValue(formData.farmerName)} ની સહી / અંગૂઠો</div>
        </div>
      </div>

      <hr style="border:none;border-top:1px solid #ddd;margin:18px 0;" />

      <p style="margin:10px 0 6px 0;font-weight:700;text-align:center;font-size:15pt;">પ્રમાણપત્ર</p>
      <p style="margin:10px 0 10px 0; text-indent:40px;">
     આથી પ્રમાણપત્ર આપવામાં આવેછે કે શ્રી.<b>${getFieldValue(formData.farmerName)}</b>,તમામ યોજનાઓ અતં ર્ગતર્ગ <b>${getFieldValue(formData.ghatakName)}</b> ઘટકમાં
અગાઉ વર્ષમાં <b>${getFieldValue(formData.year)}</b> માં જમીન નંબરના. <b>-${getFieldValue(formData.khataNumber)}</b> ખાતામાં લાભ આપલે નથી. તમે ને <b>${getFieldValue(formData.yojnaName)}</b> યોજનામાં સહાયથી મેળવવા <b>${getFieldValue(formData.ghatakName)}</b> ઘટક માટે પાત્રતા ધરાવે છે.જેની મેન્યુઅલી રેકર્ડ ચકાસણી / ખાત્રી કરી પ્રમાણપત્ર આપવામાં આવે છે. જે હકીકત સાચી અને બરાબર છે.
      </p>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;font-size:10.5pt;font-weight:700;">
        <div><b>તારીખ: </b></div>
        <div style="border-top:1px solid #333;padding-top:6px;display:inline-block;">ગ્રામ સેવક</div>
      </div>
    </div>
  </div>
      `;

      // Third Page Content
      const thirdPageContent = `
      <div style="text-align: center; margin-bottom: 40px;font-size:10.5pt;">

  <header style="text-align:center;margin-bottom:10px;">
    <h3 style="margin:2px 0;font-weight:700;font-size:15pt;">લાભાર્થી ખેડૂતનો એસેટ સાથેનો ફોટો</h3>
    <div style="margin-top:4px;"><b>વર્ષ: ${getFieldValue(formData.year)}</b></div>
    <div style="margin-top:4px;"><b>ખેડૂતનું નામ: ${getFieldValue(formData.farmerName)}, ગામ: ${getFieldValue(formData.village)}, તાલુકો: ${getFieldValue(formData.taluka)}, જિલ્લો: ${getFieldValue(formData.district)}, મો નંબર: ${getFieldValue(formData.mobileNumber)}</b></div>
  </header>

  <!-- Photo box -->
  <div style="border:1px dashed #000;width:100%;height:780px;margin:20px auto;position:relative;">
    <div style="text-align:center;position:absolute;top:35%;left:50%;transform:translate(-50%,-50%);font-size:11pt;">
      અહિયા તારનીવાડ સાથે લાભાર્થીનો ફોટોગ્રાફ ચોંટાડવો
    </div>
    <div style="border-top:2px solid #000;position:absolute;top:50%;left:0;width:100%;"></div>
    <div style="text-align:center;position:absolute;top:75%;left:50%;transform:translate(-50%,-50%);font-size:11pt;">
      અહિયા કુલ વિસ્તારનો ફોટો ગ્રાફ ચોંટાડવો
    </div>
  </div>

  <!-- Signature -->
  <div style="margin-top:20px;text-align:right;font-weight:700;">
    ${getFieldValue(formData.farmerName)} ની સહી/અંગૂઠાનો નિશાન: …………………………
  </div>

  <!-- Note -->
  <div style="margin-top:40px;font-size:10pt;">
    <b>નોંધ:</b> લાભાર્થી સાથે રાખીને ફોટોગ્રાફ પાડવાનો રહેશે. કોપ્યુટરાઈઝ્ડ મિક્સિંગ ધ્વારા લાભાર્થીનો ફોટો એસેટ સાથે મિક્સ કરેલ હશે તો ચાલશે નહી.
  </div>
</div>
      `;

      // Fourth Page Content
      const fourthPageContent = `
  <div style="margin-bottom: 40px;font-size:10.5pt;">

  <!-- Title -->
  <div style="text-align:center;margin-bottom:10px;">
    <h3 style="margin:0;font-weight:700;font-size:15pt;">એડવાન્સ પહોચ</h3>
  </div>

  <!-- Paragraph -->
  <div style="line-height:1.6;text-align:justify;">
    <div style="margin:10px 0 10px 0; text-indent:40px;">
      આથી હું નીચે સહી કરનાર શ્રી <b>${getFieldValue(formData.farmerName)}</b>, ગામ: <b>${getFieldValue(formData.village)}</b>, તાલુકો: <b>${getFieldValue(formData.taluka)}</b>, જીલ્લો: <b>${getFieldValue(formData.district)}</b> એડવાન્સ પહોચ લખી આપું છું કે <strong>જિલ્લા ખેતીવાડી અધિકારીશ્રી, જિલ્લા પંચાયત ${getFieldValue(formData.district)}</strong> તરફથી <strong>${getFieldValue(formData.yojnaName)}</strong> યોજના હેઠળ <b>${getFieldValue(formData.ghatakName)}</b> ઘટકની સહાયની રકમ રૂ <b>${getFieldValue(formData.income)}</b> .અંકે રૂપિયા <b>${getFieldValue(formData.incomeCardNumber)}</b> મળેલ છે. જે બદલ આ એડવાન્સ પહોંચ લખી આપવામાં આવે છે. જે ખરી અને બરાબર છે.
    </div>
  </div>

  <!-- Bank details table -->
  <div style="margin:12px 5px;">
    <table style="width:100%;border-collapse:collapse;font-size:11pt;">
      <thead>
        <tr>
          <th style="width:8%;border:1px solid #333;padding:8px;background:#f6f6f6;text-align:center;">ક્રમ</th>
          <th style="border:1px solid #333;padding:8px;background:#f6f6f6;text-align:left;">વિગત</th>
          <th style="width:55%;border:1px solid #333;padding:8px;background:#f6f6f6;text-align:left;">માહિતી</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border:1px solid #333;padding:8px;text-align:center;">1</td>
          <td style="border:1px solid #333;padding:8px;">બેંક પાસબુક મુજુબ નામ</td>
          <td style="border:1px solid #333;padding:8px;">${getFieldValue(formData.beneficiaryBankName)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #333;padding:8px;text-align:center;">2</td>
          <td style="border:1px solid #333;padding:8px;">બેંકનું નામ</td>
          <td style="border:1px solid #333;padding:8px;">${getFieldValue(formData.bankName)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #333;padding:8px;text-align:center;">3</td>
          <td style="border:1px solid #333;padding:8px;">શાખા</td>
          <td style="border:1px solid #333;padding:8px;">${getFieldValue(formData.bankbranchname)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #333;padding:8px;text-align:center;">4</td>
          <td style="border:1px solid #333;padding:8px;">ખાતા નંબર</td>
          <td style="border:1px solid #333;padding:8px;">${getFieldValue(formData.accountNumber)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #333;padding:8px;text-align:center;">5</td>
          <td style="border:1px solid #333;padding:8px;">IFSC કોડ</td>
          <td style="border:1px solid #333;padding:8px;">${getFieldValue(formData.bankIFSC)}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Location / Date and Stamp area -->
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin:28px 40px 0 40px;">
    <div style="font-size:12pt;line-height:1.6;">
      <div><b>સ્થળ :</b> ${getFieldValue(formData.taluka)}</div>
      <div style="margin-top:8px;"><b>તારીખ :</b> </div>
    </div>

    <div style="text-align:center;">
      <!-- stamp placeholder -->
      <div style="width:90px;height:90px;border:1px solid #333;display:inline-block;box-sizing:border-box;background:#fff;">
        <!-- optional: place an <img> here if you have a stamp image -->
      </div>
      <div style="font-size:10pt;margin-top:6px;">ટિકિટ ઉપર સહી કરાવી</div>
    </div>
  </div>

</div>
      `;
      // Fifth Page Content
      const fifthPageContent = `
       <div style="text-align: center; font-size:10.5pt;margin-bottom: 40px;">

  <!-- પ્રમાણપત્ર Heading -->
  <h3 style="text-align:center;margin:0 0 14px 0;font-weight:700;font-size:15pt;">પ્રમાણપત્ર</h3>

  <!-- પ્રમાણપત્ર Paragraph -->
  <div style="line-height:1.6;margin:0 20px 20px 20px;text-align:justify;text-indent:40px;">
    આથી હું /અમો નીચે સહી કરનાર શ્રી <b>${getFieldValue(formData.farmerName)}</b> (ખેડૂત/ જુથ લીડર ) રહેવા-ગામ:. <b>${getFieldValue(formData.village)}</b>, તાલુકો: <b>${getFieldValue(formData.taluka)}</b>, જિલ્લો: <b>${getFieldValue(formData.district)}</b> બાહેધરી આપુ છુ કે અરજીમાં સમાવિષ્ટ સર્વે નં <b>${getFieldValue(formData.landSurveyNumber)}</b> માટે લોખંડની કાંટાળી તારની વાડ બનાવવા માટે તથા સોલર ફેન્સિંગ બનાવવા માટે સોલાર પાવર યુનિટ કિટનો ખરીદીમાં નાણાકીય સહ આપવાની યોજના હેઠળ અગાઉ સહાય મેળવેલ નથી (૨) અગાઉ યોજના અંતર્ગત સમાન હેતુ માટેના જૂથમાં અમારો સમાવેશ થયેલ નદ (3) પૂર્વ મંજૂરી મળ્યા બાદ ૬૦ દિવસમાં કામગીરી પૂર્ણ કરેલ છે. આ બાબતે હું/ અમો સહમત છું.
  </div>

  <!-- Farmer details -->
  <div style="text-align:left;font-size:10.5pt;line-height:1.6;margin:0 20px 20px 20px;">
    <div>ખેડૂતનું નામ :<b> ${getFieldValue(formData.farmerName)}</b></div>
    <div>ગામનું નામ :<b> ${getFieldValue(formData.village)}</b></div>
    <div style="margin-top:6px;">
      <b>ફૅસિંગ માટે આવરી લીધેલ વિસ્તારની વિગત :</b><br>
      ખાતા નં: <b>${getFieldValue(formData.landArea)}</b>, સર્વે નં: <b>${getFieldValue(formData.landnumber)}</b>, વિસ્તાર (હે.) - <b>${getFieldValue(formData.landAreaHectares)}</b>
    </div>
  </div>

  <!-- Signatures -->
<div style="text-align:right">${getFieldValue(formData.farmerName)} ની સહી: ……………………………………</div>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin:30px 20px 40px 20px;font-size:12pt;">
    <div>ગ્રામસેવકની સહી: ……………………………………</div>
    <div style="text-align:right">વિસ્તરણ અધિકારી, <b>${getFieldValue(formData.village)}</b> ની સહી: ……………………………………</div>
  </div>

  <hr style="border:none;border-top:1px solid #333;margin:20px 0;" />

  <!-- Self Declaration Heading -->
 <h3 style="text-align:center;margin:0 0 14px 0;font-size:12pt;font-weight:700;">સ્વ ઘોસણા (Self Declaration)નો નમુનો</h3>

  <!-- Self Declaration Paragraph -->
  <div style="font-size:11pt;line-height:1.6;margin:0 20px 20px 20px;text-align:justify;text-indent:40px;">
   આથી હું નીચે સહી કરનાર પુરું નામ <b>${getFieldValue(formData.farmerName)}</b> ગામ: <b>${getFieldValue(formData.village)}</b>, તાલુકો: <b>${getFieldValue(formData.taluka)}</b>, જિલ્લા <b>${getFieldValue(formData.district)}</b> રહેવાસી આથી જાહેર કરું છું કે મારા દ્વારા આપવામાં આવેલ માહિતી અને અરજી અનુસંધાને જોડેલ દસ્તાવેજ મારી જાણ અને માન્યતા મુજબ સાચા છે અને તેમાં કોઈ બાબત છુપાયેલ નથી. હું એ જાણું છું કે, ખોટી માહિતી કે દસ્તાવેજ રજુ કરવા એ કાયદા હેઠળ શિક્ષાને પાત્ર છે અને આવા સંજોગોમાં ખોટી માહિતી કે ખોટા દસ્તાવેજના આધારે મને મળેલ લાભ રદ થવા પાત્ર છે
  </div>

  <!-- Self Declaration Signatures -->
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin:30px 20px;font-size:11pt;">
    <div>
      <b>સ્થળ :</b> ${getFieldValue(formData.village)}<br>
      <b>તારીખ :</b> 
    </div>
    <div><b>${getFieldValue(formData.farmerName)}</b> ની સહી: ……………………………………</div>
  </div>
</div>
      `;
 // Six Page Content
      const sixPageContent = `
<div style="text-align: center; font-size:10.5pt;margin-bottom: 40px;">

  <!-- Title -->
  <div style="text-align:center;margin-bottom:12px;">
    <div style="font-size:12pt;margin-bottom:6px;">(રૂ.૫૦ ના સ્ટેમ્પ પેપર પર નોટરાઈઝ)</div>
    <h3 style="margin:0;font-size:15pt;font-weight:700;">સમંતી પત્રક</h3>
  </div>

  <!-- Paragraph -->
  <div style="font-size:11pt;line-height:1.6;margin:0 20px 20px 20px;text-align:justify;text-indent:40px;">
    આથી અમો નીચે સહી કરનાર મોજે ગામ: <b>${getFieldValue(formData.village)}</b>, તાલુકો: <b>${getFieldValue(formData.taluka)}</b>, જિલ્લો: <b>${getFieldValue(formData.district)}</b> ના રહીશો આજ રોજ નીચે જણાવેલ અમારી સમંતી આપી છીએ કે શ્રી <b>${getFieldValue(formData.farmerName)}</b> ગામ: <b>${getFieldValue(formData.village)}</b>,તાલુકો: <b>${getFieldValue(formData.taluka)}</b>, જિલ્લો: <b>${getFieldValue(formData.district)}</b> ના રહીશ છે અને અમારી જમીનના <b>-${getFieldValue(formData.khataNumber)}</b> ખાતા નંબરમાં સંયુકત નામે ખાતુ ચાલે છે. જે ખાતા નંબર ઉપર શ્રી.<b>${getFieldValue(formData.farmerName)}</b> એ કરેલ <b>${getFieldValue(formData.ghatakName)}</b> ઘટકની અરજીને / સાધનને સહાયનો લાભ આપવામાં આવે તેમાં અમોને કોઇ પણ જાતનો વાંધો કે હરકત સરખું નથી તેમજ ભવિષ્યમાં સમાન ઘટકનો નિયત કરેલ સમયમર્યાદામાં આજ જમીનના ખાતા નબર ઉપર અમોને ફરીથી લાભ મળશે નહી તેની પણ અમોને જાણકારી છે.જે બદલ ઉપરોક્ત વિગતો અમોએ વાંચી સાંભળી અને સંપૂર્ણ હોશ હવસ અને બિન કેફી પણામાં નીચે સહી કરવામાં આવી છે. જે ખરૂ અને બરાબર છે.
  </div>

  <!-- Location & Date -->
  <div style="text-align:left;line-height:1.6;margin:0 20px 20px 20px;">
    <div><b>સ્થળ :</b> ${getFieldValue(formData.village)}</div>
    <div><b>તારીખ :</b> </div>
  </div>

  <!-- Table -->
<div style="width: 100%; border: 1px solid black; border-collapse: collapse; font-size: 14px;">

    <!-- Header Row -->
    <div style="display: flex; border-bottom: 1px solid black; font-weight: bold; text-align: center;">
      <div style="width: 65%; border-right: 1px solid black; padding: 8px;">અ.નં.    સંયુક્ત ખાતેદારનું નામ</div>
      <div style="width: 35%; padding: 8px;">સહી</div>
    </div>

    <!-- Single merged row (like in image) -->
    <div style="display: flex;">
      <div style="width: 65%; border-right: 1px solid black; padding: 8px;">
        ${getFieldValue(formData.additionalInfo)}
      </div>
      <div style="width: 35%; padding: 8px;"></div>
    </div>

  </div>
</div>
       `;

       // Seven Page Content
      const sevenpageContent = `
      <div style="margin-bottom: 40px;font-size:10.5pt;">

  <!-- Header -->
  <div style="text-align:center;margin-bottom:8px;">
    <div style="font-size:12pt;font-weight:700;">પાક રક્ષણ હેતુ ખેતરની ફરતે તાર ફેન્સીગ અંતર્ગત રજૂ કરેલ બીલનું પ્રમાણપત્ર
</div>
    <div style="margin-top:6px;">
      <b>ખેડૂતનું નામ : ${getFieldValue(formData.farmerName)}, ગામ: ${getFieldValue(formData.village)}, તાલુકો: ${getFieldValue(formData.taluka)}, જિલ્લો: ${getFieldValue(formData.district)}, મો.: ${getFieldValue(formData.mobileNumber)}</b>
    </div>
  </div>

  <!-- Large table (many empty rows) -->
  <div style="margin-top:12px;">
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr>
          <th style="width:6%;border:1px solid #222;padding:6px;background:#f6f6f6;text-align:center;">અ.નં.</th>
          <th style="width:54%;border:1px solid #222;padding:6px;background:#f6f6f6;text-align:left;">થયેલ ખર્ચ ના બીલની વિગત</th>
          <th style="width:20%;border:1px solid #222;padding:6px;background:#f6f6f6;text-align:center;">બીલ નં & તારીખ</th>
          <th style="width:20%;border:1px solid #222;padding:6px;background:#f6f6f6;text-align:right;">બીલની રકમ રૂ.</th>
        </tr>
      </thead>
      <tbody>
        <!-- Generate many empty rows for filling by hand -->
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">1</td><td style="border:1px solid #222;padding:5px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:5px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">2</td><td style="border:1px solid #222;padding:5px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:5px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">3</td><td style="border:1px solid #222;padding:5px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:5px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">4</td><td style="border:1px solid #222;padding:5px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:5px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">5</td><td style="border:1px solid #222;padding:5px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:5px;"></td></tr>

        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">6</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">7</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">8</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">9</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">10</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>

        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">11</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">12</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">13</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">14</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">15</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>

        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">16</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">17</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">18</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">19</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>
        <tr><td style="border:1px solid #222;padding:8px;text-align:center;">20</td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td><td style="border:1px solid #222;padding:8px;"></td></tr>

      </tbody>
    </table>
  </div>

  <!-- Footer note and signature -->
  <div style="margin-top:10px;font-size:10pt;">
    <div style="margin:8px 0;text-align:left;">
      ઉપરોક્ત બીલ મુજબનો ખર્ચ અમોએ અમારા ખેતરમાં બનાવેલ તાર ફેન્સીંગમા ખરેખર કરેલ છે. જેની હું ખાતરી આપુ છુ.
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:30px;">
      <div style="font-size:11pt;"><b>સ્થળ : ${getFieldValue(formData.village)}</b></div>
      <div style="text-align:right;">
        <div style="display:inline-block;padding-top:6px;">${getFieldValue(formData.farmerName)} ની સહી: …………………………</div>
      </div>
    </div>
  </div>

</div>
       `;
      
      // Create first page
      pdfContent.innerHTML = firstPageContent;
        
      // Add to document temporarily
      document.body.appendChild(pdfContent);
        
      // Wait for fonts to load
      await document.fonts.ready;
        
      // Generate canvas from the content
      const canvas = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Create PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgData = canvas.toDataURL('image/jpeg', 0.7);
      
      // Calculate dimensions to fit A4
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Add first page
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Create second page
      pdfContent.innerHTML = secondPageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for second page
      const canvas2 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Add second page to PDF
      pdf.addPage();
      const imgData2 = canvas2.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData2, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Create third page
      pdfContent.innerHTML = thirdPageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for third page
      const canvas3 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Add third page to PDF
      pdf.addPage();
      const imgData3 = canvas3.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData3, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Create fourth page
      pdfContent.innerHTML = fourthPageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for fourth page
      const canvas4 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Add fourth page to PDF
      pdf.addPage();
      const imgData4 = canvas4.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData4, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Create fifth page
      pdfContent.innerHTML = fifthPageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for fifth page
      const canvas5 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true,
        scrollX: 0,
        scrollY: 0
      });
      
      // Add fifth page to PDF
      pdf.addPage();
      const imgData5 = canvas5.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData5, 'JPEG', 0, 0, pdfWidth, pdfHeight);

      // Create six page
      pdfContent.innerHTML = sixPageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for six page
      const canvas6 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Add six page to PDF
      pdf.addPage();
      const imgData6 = canvas6.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData6, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Create six page
      pdfContent.innerHTML = sevenpageContent;
      
      // Wait for fonts to load again
      await document.fonts.ready;
      
      // Generate canvas for six page
      const canvas7 = await html2canvas(pdfContent, {
        scale: 1.2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        width: 794,
        height: 1123,
        logging: false,
        removeContainer: true
      });
      
      // Add seven page to PDF
      pdf.addPage();
      const imgData7 = canvas7.toDataURL('image/jpeg', 0.7);
      pdf.addImage(imgData7, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Remove temporary element
      document.body.removeChild(pdfContent);
      
      pdf.save('પાક_રક્ષણ_ફેન્સીગ.pdf');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('PDF બનાવતી વખતે ભૂલ આવી. કૃપા કરીને ફરીથી પ્રયાસ કરો.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const onSaveData = async (data: FormData) => {
    setIsSaving(true);
    try {
      // Store submitted data
      setSubmittedData(data);
      
      // Simulate saving data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form data saved:', data);
      alert('ડેટા સફળતાપૂર્વક સેવ થયો!');
      
      // Store in localStorage for demo
      localStorage.setItem('farmerFormData', JSON.stringify(data));
      
      // Show data display after successful PDF generation
      setShowForm(false);
    } catch (error) {
      console.error('Error saving data:', error);
      alert('ડેટા સેવ કરતી વખતે ભૂલ આવી. કૃપા કરીને ફરીથી પ્રયાસ કરો.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = () => {
    setShowForm(true);
    setSubmittedData(null);
  };

  // Show data display if form has been submitted
  if (!showForm && submittedData) {
    return <DataDisplay data={submittedData} onEdit={handleEdit} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
                        {onBack && (
                <button
                  onClick={onBack}
                  className="mb-4 flex items-center text-white hover:text-green-200 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  પાછા જાઓ
                </button>
              )}
          <div className="text-center mb-8 border-b-2 border-green-200 pb-6">
            <h1 className="text-3xl font-bold text-green-800 mb-2">ટ્રેકટર ની ભૌતિક અને સાધનિક કાગળોનો ચકાસણી અહેવાલ</h1>
          </div>

          <form onSubmit={handleSubmit(onSaveData)} className="space-y-8">
            {/* Section 1: Basic Information */}
            <div className="rounded-xl mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <FileText className="mr-2" size={20} />
                મૂળભૂત માહિતી
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <input
                    {...register('farmerName', { required: 'આ ફીલ્ડ આવશ્યક છે' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="ખેડૂતનું નામ દાખલ કરો"
                  />
                  {errors.farmerName && (
                    <p className="text-red-500 text-sm mt-1">{errors.farmerName.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('mobileNumber', { required: 'મોબાઇલ નંબર આવશ્યક છે' })}
                    type="tel"
                    placeholder="મોબાઇલ નંબર"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                  {errors.mobileNumber && <p className="text-red-500 text-sm mt-1 gujarati-text">{errors.mobileNumber.message}</p>}
                </div>

                <div>
                  <input
                    {...register('village', { required: 'આ ફીલ્ડ આવશ્યક છે' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="ગામનું નામ દાખલ કરો"
                  />
                  {errors.village && (
                    <p className="text-red-500 text-sm mt-1">{errors.village.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('taluka', { required: 'આ ફીલ્ડ આવશ્યક છે' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="તાલુકાનું નામ દાખલ કરો"
                  />
                  {errors.taluka && (
                    <p className="text-red-500 text-sm mt-1">{errors.taluka.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('district', { required: 'આ ફીલ્ડ આવશ્યક છે' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="જિલ્લાનું નામ દાખલ કરો"
                  />
                  {errors.district && (
                    <p className="text-red-500 text-sm mt-1">{errors.district.message}</p>
                  )}
                </div>
                
                <div>
                  <select
                    {...register('caste', { required: 'જાતિ પસંદ કરો' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  >
                    <option value="">જાતિ</option>
                    <option value="General">સામાન્ય</option>
                    <option value="SC">અનુ.જાતિ</option>
                    <option value="ST">અનુ.જન જાતિ</option>
                    <option value="OBC">ઓ બી સી</option>
                  </select>
                  {errors.caste && <p className="text-red-500 text-sm mt-1 gujarati-text">{errors.caste.message}</p>}
                </div>

                                <div>
                  <select
                    {...register('casteCertificate', { required: 'ખેડૂત કેટેગરી પસંદ કરો' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  >
                    <option value="">ખેડૂત કેટેગરી</option>
                    <option value="નાના">નાના</option>
                    <option value="સીમાંત">સીમાંત</option>
                    <option value="મોટા">મોટા</option>
                  </select>
                  {errors.casteCertificate && <p className="text-red-500 text-sm mt-1 gujarati-text">{errors.casteCertificate.message}</p>}
                </div>

                <div>
                  <select
                    {...register('year', { required: 'યોજનાનું વર્ષ પસંદ કરો' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  >
                    <option value="">યોજનાનું વર્ષ</option>
                    <option value="2024-25">2029-30</option>
                    <option value="2024-25">2027-28</option>
                    <option value="2024-25">2026-27</option>
                    <option value="2024-25">2025-26</option>
                    <option value="2024-25">2024-25</option>
                    <option value="2023-24">2023-24</option>
                    <option value="2022-23">2022-23</option>
                  </select>
                  {errors.year && <p className="text-red-500 text-sm mt-1 gujarati-text">{errors.year.message}</p>}
                </div>
                <div>
                  <input
                    {...register('beneficiaryBankName')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="બેંક મુજબ નામ દાખલ કરો"
                  />
                </div>
                
                <div>
                  <input
                    {...register('bankName')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="બેંક નું નામ"
                  />
                </div>

                
                <div>
                  <input
                    {...register('bankbranchname')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="બેંક શાખા"
                  />
                </div>
                
                <div>
                  <input
                    {...register('bankIFSC')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="બેંકનો IFSC કોડ"
                  />
                </div>

                <div className="md:col-span-2">
                  <input
                    {...register('accountNumber')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="એકાઉન્ટ નંબર દાખલ કરો"
                  />
                </div>
              </div>
            </div>

           {/* Scheme and Land Details */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gujarati-text">
                <MapPin className="w-5 h-5 mr-2 text-green-600" />
                યોજના અને જમીનની વિગતો
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    {...register('yojnaName')}
                    type="text"
                    placeholder="યોજનાનું નામ"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('ghatakName')}
                    type="text"
                    placeholder="ઘટકનું નામ"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 gujarati-text">
                ઉદારણ તરીકે ૨૦૨૫-૨૬/I/ પછી જે નંબર અથવા વિગત હોય તે લખવી 
              </h3>
              
              <div className="space-y-4">
                <div>
                  <input
                    {...register('ikhedutNumber')}
                    type="text"
                    placeholder="IKHEDUT અરજી નંબર: "
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('khataNumber')}
                    type="text"
                    placeholder="જમીન નો ખાતા નંબર"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('landnumber')}
                    type="text"
                    placeholder="જમીન નો સર્વે નંબર"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('landSurveyNumber')}
                    type="text"
                    placeholder="જમીનનું ક્ષેત્રફળ (હે.)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('landArea')}
                    type="text"
                    placeholder="ફેંસિંગ માટે આવરી લીધેલ ખાતા નંબર"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('landAreaHectares')}
                    type="text"
                    placeholder="ફેંસિંગ માટે આવરી લીધેલ ક્ષેત્રફળ (હે.)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('income')}
                    type="text"
                    placeholder="સહાયની રકમ"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>

                <div>
                  <input
                    {...register('incomeCardNumber')}
                    type="text"
                    placeholder="સહાયની રકમ શબ્દોમાં"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    lang="gu"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <p className="text-gray-700 mb-2 gujarati-text"><strong>1. xyz (એન્ટર આપતું જ્વું નામ ઉમેરતું જવું )</strong></p>
              <p className="text-gray-700 mb-4 gujarati-text"><strong>2 .abc જો સાયુક્ત ખાતેદાર ન હોય તો "-" કરી દેવું </strong></p>
              
              <div>
                <textarea
                  {...register('additionalInfo')}
                  placeholder="સયુક્ત ખાતેદારો ની વિગત"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  lang="gu"
                  dir="ltr"
                />
              </div>
            </div>
           
            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 pt-6 border-t-2 border-gray-200">
              <button
                type="button"
                onClick={generatePDF}
                disabled={isGeneratingPDF}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                <Download className="mr-2" size={20} />
                {isGeneratingPDF ? 'PDF બનાવી રહ્યા છે...' : 'PDF બનાવો'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TractorSubsidyBanas;