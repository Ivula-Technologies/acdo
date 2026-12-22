"use client"

import { useState } from "react"
import "./FocusAreas.css"

const FocusAreas = () => {
  const [selectedArea, setSelectedArea] = useState(null)

  const focusAreas = [
    {
      title: "Climate Adaptation & Mitigation",
      description:
        "We join the global quest to save the planet by reducing pollution, safeguarding water resources, and enriching ecosystems through nature-based solutions.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2013&q=80",
      color: "#0d6635",
      fullDescription: `ACDO-West Kenya joins the global quest to save the planet by contributing to efforts aimed at: reducing pollution, safeguarding water resources and enrichment of the ecosystem by promotion of nature based solutions, environment friendly farming practices, organic farming and research-based crop species.

      ACDO further invests in sharing and dissemination of knowledge, skills and information towards shaping attitudes and practices of environmental conservation at the grassroot level to achieve resilient climate, while also influencing service delivery through government ministries and related partners' engagement.
      
      We therefore give due attention to tree planting in churches, schools and other identified areas that require afforestation and beautification such as hospitals and other institutions. ACDO offers promotion and training at the community level on tree husbandry targeting: nurseries, fruit trees, water-friendly species, as well as access and linkages to important information and relevant partners.`,
    },
    {
      title: "Health Promotion",
      description:
        "We support both private and public health service providers through policy advocacy and improving accessibility of health services at the grassroot level.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      color: "#6eb545",
      fullDescription: `ACDO-West Kenya supports both private and public health service providers through participation and promotion of policies that will result into better services. This is achieved through policy advocacy and offering technical support to the structures and health systems that have been established.

      We are also supporting local communities by improving availability and accessibility of health services while also promoting preventive health at the grass root level. ACDO-West Kenya supports the Kenyan government in its quest to achieve Universal Health Coverage, decentralization of the health system, and greater involvement and inclusion of the private sector and communities in providing health services.
      
      It does this by strengthening the private sector, supporting decentralized structures, supporting local communities, and improving governance in the health sectors from the grass roots. ACDO-West Kenya makes strategic investments to build partnerships and stakeholders' capacity that will have a sustainable impact on key public health priorities leveraging on technology to:
      • Increase access to quality health services
      • Increasing the engagement of individuals and communities in the management of their own health and health systems
      • Improving the management and performance of the health system`,
    },
    {
      title: "Economic Empowerment",
      description:
        "We focus on women and young people as sustainable change agents, supporting them through revolving fund schemes and labor force in group work.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
          <polyline points="16 7 22 7 22 13"></polyline>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      color: "#f26430",
      fullDescription: `Globally the women population has proven sustainable change agents especially in set ups where orphans and the vulnerable populations are concerned, this has informed our leaning towards women and young people who possess the potential to further strategies and interventions implemented. In fact, sixty percent of farm related activities, revolving fund schemes and labour force in group work has been the preserve of this category.

      The homeless, hungry and oppressed communities have found natural support and economic boost courtesy of the empowered women populations supported by ACDO. An empowered woman denotes an empowered generation as has been confirmed in these homesteads.
      
      Our economic empowerment programs include:
      • Financial literacy training
      • Microfinance and savings groups
      • Entrepreneurship development
      • Market access facilitation
      • Skills development and vocational training`,
    },
    {
      title: "Smart Agriculture",
      description:
        "We improve agricultural productivity and profitability through innovation, technology, and environment-friendly farming practices.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <path d="M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0Z"></path>
          <path d="M12 2v20"></path>
          <path d="M12 12H2"></path>
          <path d="m12 9 3-3"></path>
          <path d="m12 15-3 3"></path>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      color: "#0d6635",
      fullDescription: `ACDO-West Kenya is committed to increasing and improving agricultural productivity and profitability through innovation and technology. Our smart agriculture initiatives focus on sustainable farming practices that are both environmentally friendly and economically viable.

      Our approach includes:
      • Promotion of climate-smart agricultural techniques
      • Training on organic farming methods
      • Introduction of drought-resistant crop varieties
      • Water conservation and irrigation technologies
      • Post-harvest handling and value addition
      • Market linkages for agricultural products
      
      We work with smallholder farmers to enhance food security while ensuring sustainable land use and environmental conservation. Through demonstration farms and farmer field schools, we showcase best practices and encourage adoption of improved agricultural methods.`,
    },
    {
      title: "Education",
      description:
        "We focus on holistic education as a pathway to community development, equipping present and future generations for unprecedented opportunities.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80",
      color: "#6eb545",
      fullDescription: `The best leverage to any given people is knowledge and skills inculcation, this opens to the society a wide vista for improvement in areas of concern: health, food security, and general development. This is the basis for ACDO's focus on holistic education as one way to foster community development.

      ACDO uses a holistic approach to education and lifelong skills development, as a measure to equip the present generation and the future ones for unprecedented opportunities and challenges occasioned by social change. The future demands all rounded communities for development trends to remain sustainable, our empowerment methods thus focus on the: physical, mental, social, spiritual and emotional education or training for community members and individuals.
      
      Both formal and informal approaches are promoted in this facet because communities have varying capacity and needs; apprenticeship and school fee support or subsidy for school-age beneficiaries are embraced, while adults are also given proper trainings toward greater financial independence and self-reliance. The professionals also influence desired change through curriculum support services.`,
    },
    {
      title: "Mental Health",
      description:
        "We provide affordable, appropriate, available and accessible mental health services, addressing various disorders and promoting wellbeing.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="focus-icon"
        >
          <path d="M12 2a7 7 0 0 0-7 7c0 2.1 2 3.4 3 4.8C9.5 15.5 10 17 10 19v1a2 2 0 0 0 2 2v0a2 2 0 0 0 2-2v-1c0-2 .5-3.5 2-5.2 1-1.4 3-2.7 3-4.8a7 7 0 0 0-7-7Z"></path>
          <path d="M10 19a2 2 0 1 1 4 0"></path>
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      color: "#f26430",
      fullDescription: `Using data collected we are able to come up with policy and best practice in the provision of affordable, appropriate, available and accessible mental health services. Until few years ago we have seen an increasing acknowledgement of the important role mental health plays in achieving global development goals, as illustrated by the inclusion of mental health in the Sustainable Development Goals.

      In keeping with the Sustainable Development Goals (SDG) ambitions to reduce Non Communicable Diseases (NCDs) through prevention and treatment of mental disorders, promoting mental health and wellbeing, and efforts towards ending stigma and discrimination against people with mental health problems. People from all walks of life with severe mental health conditions die prematurely as much as decades early due to preventable mental conditions.
      
      Our activities and pillars include:
      • Awareness
      • Education
      • Advocacy
      • Connection
      • Community
      
      ACDO brings together professionals both in mental health Team and non-mental health fields to work together in research and interventions in mental health. Some of the common areas that we are concerned with include but are not limited to: Mood disorders (depression, bipolar depression), Anxiety disorders, Personality disorders, Substance abuse disorders, Trauma related disorders (PTSD, trauma), Eating disorders, Community Mental Health, School Mental health, Mental health in children, Family conflict/violence, Mental health in old age, and Mental health in pregnancy & after delivery.`,
    },
  ]

  const handleLearnMore = (index) => {
    setSelectedArea(index)
  }

  const handleCloseDialog = () => {
    setSelectedArea(null)
  }

  return (
    <section id="focus-areas" className="focus-areas section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Focus Areas</h2>
          <p className="section-subtitle">
            We thematically focus on climate adaptation and mitigation, health promotion and policy advocacy, economic
            empowerment, smart agriculture and education.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <div key={index} className="focus-card">
              <div className="focus-image-container">
                <img src={area.image || "/placeholder.svg"} alt={`${area.title} initiatives`} className="focus-image" />
              </div>
              <div className="focus-content">
                <div className="focus-icon-container" style={{ backgroundColor: `${area.color}20` }}>
                  {area.icon}
                </div>
                <h3 className="focus-title">{area.title}</h3>
                <p className="focus-description">{area.description}</p>
                <button
                  onClick={() => handleLearnMore(index)}
                  className="focus-learn-more"
                  style={{ color: area.color }}
                  aria-label={`Learn more about ${area.title}`}
                >
                  <span>Learn more</span>
                  <span className="focus-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedArea !== null && (
        <div className="dialog-overlay" onClick={handleCloseDialog}>
          <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-header">
              <div className="dialog-icon-container" style={{ backgroundColor: `${focusAreas[selectedArea].color}20` }}>
                {focusAreas[selectedArea].icon}
              </div>
              <h3 className="dialog-title">{focusAreas[selectedArea].title}</h3>
              <button className="dialog-close" onClick={handleCloseDialog} aria-label="Close dialog">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="dialog-image-container">
              <img
                src={focusAreas[selectedArea].image || "/placeholder.svg"}
                alt={focusAreas[selectedArea].title}
                className="dialog-image"
              />
            </div>
            <div className="dialog-description">
              {focusAreas[selectedArea].fullDescription.split("\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="dialog-footer">
              <button onClick={handleCloseDialog} className="dialog-close-btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default FocusAreas
