const KeyEducationSection = ({ selectedRegion }) => {
    // remove useState, use the prop instead
    const chartData = {
      labels: ["Primary", "Secondary", "TVET", "University"],
      datasets: [
        {
          label: "Enrollment Overview",
          data: enrollmentData[selectedRegion] || enrollmentData["All Regions"],
          backgroundColor: "#60a5fa",
          borderRadius: 8,
        },
      ],
    };
  
    const stats = statsData[selectedRegion] || statsData["All Regions"];
    // ...rest of component stays the same
  };
  