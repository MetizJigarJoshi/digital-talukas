import React from 'react';
import { 
  FileText, 
  Tractor, 
  Building2, 
  Users, 
  MapPin, 
  Calendar,
  Settings,
  ChevronRight,
  Home
} from 'lucide-react';

interface FormListingProps {
  onFormSelect: (formType: string) => void;
}

const FormListing: React.FC<FormListingProps> = ({ onFormSelect }) => {
  const formCategories = [
    {
      title: 'I KHEDUT(સામાજિક કાગળો)',
      icon: <Tractor className="w-6 h-6" />,
      forms: [
        {
          title: 'ટ્રેક્ટર સબસિડી સાધનિક કાગળો',
          icon: <Tractor className="w-5 h-5 text-green-600" />,
          key: 'tractor-subsidy'
        },
        {
          title: 'ટ્રેક્ટર સબસિડી સાધનિક (બનાસ)',
          icon: <Tractor className="w-5 h-5 text-blue-600" />,
          key: 'tractor-subsidy-banas'
        },
        {
          title: 'પાક રક્ષણ તાર કેસીંગ સાધનિક કાગળો',
          icon: <Settings className="w-5 h-5 text-purple-600" />,
          key: 'crop-protection'
        },
        {
          title: 'સ્માર્ટ ફોન યોજના સાધનિક કાગળો',
          icon: <FileText className="w-5 h-5 text-orange-600" />,
          key: 'smartphone-scheme'
        },
        {
          title: 'સોલાર પાવર પ્રોટેક્ટર સાધનિક કાગળો',
          icon: <Settings className="w-5 h-5 text-yellow-600" />,
          key: 'solar-power'
        },
        {
          title: 'ટ્રેક્ટર સાધન ચકાસણી અહેવાલ',
          icon: <Tractor className="w-5 h-5 text-green-600" />,
          key: 'tractor-verification'
        },
        {
          title: 'વિધાન સાધનો ચકાસણી અહેવાલ',
          icon: <FileText className="w-5 h-5 text-blue-600" />,
          key: 'equipment-verification'
        }
      ]
    },
    {
      title: 'સ્વ ધોધણા અને વિવિધ અરજીઓ',
      icon: <FileText className="w-6 h-6" />,
      forms: []
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Home className="w-8 h-8 text-indigo-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-800 gujarati-text">
              સરકારી ફોર્મ પોર્ટલ
            </h1>
          </div>
          <p className="text-gray-600 gujarati-text">
            તમામ સરકારી ફોર્મ અને અરજીઓ
          </p>
        </div>

        {/* Form Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {formCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-3 bg-indigo-100 rounded-lg mr-3">
                      {category.icon}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3 gujarati-text">
                  {category.title}
                </h3>

                {/* Forms List */}
                {category.forms.length > 0 && (
                  <div className="space-y-2">
                    {category.forms.map((form, formIndex) => (
                      <button
                        key={formIndex}
                        onClick={() => onFormSelect(form.key)}
                        className="w-full flex items-center p-3 bg-gray-50 hover:bg-indigo-50 rounded-lg transition-colors duration-200 text-left group"
                      >
                        <div className="flex items-center flex-1">
                          {form.icon}
                          <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-indigo-600 gujarati-text">
                            {form.title}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                      </button>
                    ))}
                  </div>
                )}

                {category.forms.length === 0 && (
                  <p className="text-sm text-gray-500 gujarati-text">
                    ટૂંક સમયમાં ઉપલબ્ધ થશે
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
};

export default FormListing;