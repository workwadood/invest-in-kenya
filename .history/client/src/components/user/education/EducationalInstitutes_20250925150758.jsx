import React from 'react';

const EducationInstitutions = () => {
  const institutions = [
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "Technical University of Kenya",
      type: "Technical University",
      city: "Nairobi City",
      description: "Specializes in technical and vocational training, bridging knowledge with industry needs.",
    },
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "Africa Nazarene University",
      type: "Private University",
      city: "Ongata Rongai",
      description: "Offers faith-based education in a serene environment, focus on student development.",
    },
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "US Inter-National University",
      type: "International University",
      city: "Kasarani",
      description: "Provides American-style higher education with international student and global perspective.",
    },
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "Nairobi National University",
      type: "Private University",
      city: "Nairobi City",
      description: "Kenya's largest and oldest university, offering a wide range of academic programs.",
    },
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "Stratmore Collage/University",
      type: "Private University",
      city: "Madaraka, Nairobi",
      description: "Known for business, IT, law programs, focusing on ethics and professional development.",
    },
    {
      image: "https://placehold.co/400x250/E5E7EB/1F2937?text=University+Placeholder",
      name: "Kenyatta Medical University",
      type: "International University",
      city: "Kahawa, Nairobi",
      description: "A major public university with diverse faculties and a strong emphasis on research.",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased p-8">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-8">
          Student Enrollment by Level
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutions.map((institution, index) => (
            <div key={index} className="rounded-lg overflow-hidden border border-green-400 p-4">
              <div className="mb-4 rounded-md overflow-hidden">
                <img src={institution.image} alt={institution.name} className="w-full h-auto object-cover" />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900">{institution.name}</h3>
                <span className="bg-gray-200 text-gray-800 text-xs font-semibold px-2 py-1 rounded-full">
                  {institution.type}
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-2">{institution.city}</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {institution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationInstitutions;