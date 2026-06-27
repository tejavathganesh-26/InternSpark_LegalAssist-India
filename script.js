const legalData = [
  {
    id: "bns-103",
    section: "103",
    act: "BNS",
    crime: "Murder",
    description:
      "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.",
    punishment: "Death or imprisonment for life, and fine",
    maxPunishment: "Death",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-104", "bns-105", "bns-106"],
    keywords: ["murder", "kill", "homicide", "death", "section 103"],
    updated: "2024-07-01",
  },
  {
    id: "bns-104",
    section: "104",
    act: "BNS",
    crime: "Culpable Homicide not amounting to Murder",
    description:
      "Whoever commits culpable homicide not amounting to murder shall be punished with imprisonment for life, or imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years or life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-103", "bns-105"],
    keywords: ["culpable homicide", "manslaughter", "section 104"],
    updated: "2024-07-01",
  },
  {
    id: "bns-105",
    section: "105",
    act: "BNS",
    crime: "Causing Death by Negligence",
    description:
      "Whoever causes the death of any person by doing any rash or negligent act not amounting to culpable homicide shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 5 years, and fine",
    maxPunishment: "5 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-103", "bns-104"],
    keywords: ["negligence", "death by negligence", "rash act", "section 105"],
    updated: "2024-07-01",
  },
  {
    id: "bns-106",
    section: "106",
    act: "BNS",
    crime: "Abetment of Suicide",
    description:
      "If any person commits suicide, whoever abets the commission of such suicide shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-103", "bns-107"],
    keywords: ["suicide", "abetment", "section 106"],
    updated: "2024-07-01",
  },
  {
    id: "bns-107",
    section: "107",
    act: "BNS",
    crime: "Attempt to Murder",
    description:
      "Whoever attempts to commit murder shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-103", "bns-108"],
    keywords: ["attempt to murder", "section 107"],
    updated: "2024-07-01",
  },
  {
    id: "bns-108",
    section: "108",
    act: "BNS",
    crime: "Attempt to Commit Culpable Homicide",
    description:
      "Whoever attempts to commit culpable homicide not amounting to murder shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-104", "bns-107"],
    keywords: ["attempt", "culpable homicide", "section 108"],
    updated: "2024-07-01",
  },
  {
    id: "bns-115",
    section: "115",
    act: "BNS",
    crime: "Voluntarily Causing Hurt",
    description:
      "Whoever voluntarily causes hurt to any person shall be punished with imprisonment of either description for a term which may extend to one year, or with fine which may extend to one thousand rupees, or with both.",
    punishment: "Imprisonment up to 1 year, or fine up to Rs. 1000, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-116", "bns-117"],
    keywords: ["hurt", "assault", "voluntarily causing hurt", "section 115"],
    updated: "2024-07-01",
  },
  {
    id: "bns-116",
    section: "116",
    act: "BNS",
    crime: "Voluntarily Causing Grievous Hurt",
    description:
      "Whoever voluntarily causes grievous hurt shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-115", "bns-117"],
    keywords: ["grievous hurt", "serious injury", "section 116"],
    updated: "2024-07-01",
  },
  {
    id: "bns-117",
    section: "117",
    act: "BNS",
    crime: "Voluntarily Causing Hurt by Dangerous Weapons",
    description:
      "Whoever voluntarily causes hurt by means of any instrument for shooting, stabbing or cutting, or any instrument which, used as a weapon of offence, is likely to cause death, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-115", "bns-116"],
    keywords: ["dangerous weapon", "hurt", "weapon", "section 117"],
    updated: "2024-07-01",
  },
  {
    id: "bns-118",
    section: "118",
    act: "BNS",
    crime: "Assault or Criminal Force",
    description:
      "Whoever assaults or uses criminal force to any person otherwise than on grave and sudden provocation shall be punished with imprisonment of either description for a term which may extend to three months, or with fine which may extend to five hundred rupees, or with both.",
    punishment: "Imprisonment up to 3 months, or fine up to Rs. 500, or both",
    maxPunishment: "3 Months",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-115", "bns-119"],
    keywords: ["assault", "criminal force", "section 118"],
    updated: "2024-07-01",
  },
  {
    id: "bns-119",
    section: "119",
    act: "BNS",
    crime: "Assault or Criminal Force to Woman with Intent to Outrage her Modesty",
    description:
      "Whoever assaults or uses criminal force to any woman, intending to outrage or knowing it to be likely that he will thereby outrage her modesty, shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 5 years, and fine",
    maxPunishment: "5 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-118", "bns-120"],
    keywords: ["outrage modesty", "assault on woman", "molestation", "section 119"],
    updated: "2024-07-01",
  },
  {
    id: "bns-120",
    section: "120",
    act: "BNS",
    crime: "Sexual Harassment",
    description:
      "A man committing any of the following acts: physical contact and advances involving unwelcome and explicit sexual overtures, or a demand or request for sexual favours, or making sexually coloured remarks, shall be punished with rigorous imprisonment for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-119", "bns-121"],
    keywords: ["sexual harassment", "workplace harassment", "section 120"],
    updated: "2024-07-01",
  },
  {
    id: "bns-121",
    section: "121",
    act: "BNS",
    crime: "Stalking",
    description:
      "Whoever follows a person and contacts, or attempts to contact such person to foster personal interaction repeatedly despite a clear indication of disinterest by such person shall be punished with imprisonment of either description for a term which may extend to five years, or with fine, or with both.",
    punishment: "Imprisonment up to 5 years, or fine, or both",
    maxPunishment: "5 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-119", "bns-120"],
    keywords: ["stalking", "following", "harassment", "section 121"],
    updated: "2024-07-01",
  },
  {
    id: "bns-303",
    section: "303",
    act: "BNS",
    crime: "Theft",
    description:
      "Whoever, intending to take dishonestly any movable property out of the possession of any person without that person's consent, moves that property in order to such taking, is said to commit theft.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-304", "bns-305", "bns-306"],
    keywords: ["theft", "stealing", "robbery", "section 303", "section 379"],
    updated: "2024-07-01",
  },
  {
    id: "bns-304",
    section: "304",
    act: "BNS",
    crime: "Snatching",
    description:
      "Whoever, with the intent to commit theft, suddenly or quickly or forcibly seizes or secures or grabs or takes away from any person, anything which is being carried, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-303", "bns-305"],
    keywords: ["snatching", "theft", "bag snatching", "section 304"],
    updated: "2024-07-01",
  },
  {
    id: "bns-305",
    section: "305",
    act: "BNS",
    crime: "Theft in a Dwelling House",
    description:
      "Whoever commits theft in any building, tent or vessel used as a human dwelling or for the custody of property shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-303", "bns-304"],
    keywords: ["house theft", "dwelling", "burglary", "section 305"],
    updated: "2024-07-01",
  },
  {
    id: "bns-306",
    section: "306",
    act: "BNS",
    crime: "Theft by Clerk or Servant of Property in Possession of Master",
    description:
      "Whoever, being a clerk or servant or being employed in the capacity of a clerk or servant, commits theft of any property in the possession of his master or employer, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-303", "bns-305"],
    keywords: ["clerk theft", "servant theft", "embezzlement", "section 306"],
    updated: "2024-07-01",
  },
  {
    id: "bns-307",
    section: "307",
    act: "BNS",
    crime: "Robbery",
    description:
      "Whoever commits robbery shall be punished with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine; and if the robbery be committed on the highway after sunset and before sunrise, the imprisonment may extend to fourteen years.",
    punishment: "Imprisonment up to 10 years (14 on highway at night), and fine",
    maxPunishment: "14 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-303", "bns-308"],
    keywords: ["robbery", "dacoity", "highway robbery", "section 307", "section 392"],
    updated: "2024-07-01",
  },
  {
    id: "bns-308",
    section: "308",
    act: "BNS",
    crime: "Dacoity",
    description:
      "When five or more persons conjointly commit or attempt to commit a robbery, or where the whole number of persons conjointly committing or attempting to commit a robbery, and persons present and aiding such commission or attempt, amount to five or more, every person so committing, attempting or aiding, is said to commit dacoity.",
    punishment: "Imprisonment for life, or rigorous imprisonment up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-307", "bns-309"],
    keywords: ["dacoity", "gang robbery", "section 308", "section 395"],
    updated: "2024-07-01",
  },
  {
    id: "bns-309",
    section: "309",
    act: "BNS",
    crime: "Making Preparation for Committing Dacoity",
    description:
      "Whoever makes any preparation for committing dacoity shall be punished with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-307", "bns-308"],
    keywords: ["preparation", "dacoity", "section 309"],
    updated: "2024-07-01",
  },
  {
    id: "bns-310",
    section: "310",
    act: "BNS",
    crime: "Criminal Misappropriation of Property",
    description:
      "Whoever dishonestly misappropriates or converts to his own use any movable property, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-311", "bns-312"],
    keywords: ["misappropriation", "embezzlement", "section 310", "section 403"],
    updated: "2024-07-01",
  },
  {
    id: "bns-311",
    section: "311",
    act: "BNS",
    crime: "Criminal Breach of Trust",
    description:
      "Whoever, being in any manner entrusted with property, or with any dominion over property, dishonestly misappropriates or converts to his own use that property, or dishonestly uses or disposes of that property in violation of any direction of law prescribing the mode in which such trust is to be discharged, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-310", "bns-312"],
    keywords: ["breach of trust", "trust", "section 311", "section 406"],
    updated: "2024-07-01",
  },
  {
    id: "bns-312",
    section: "312",
    act: "BNS",
    crime: "Criminal Breach of Trust by Public Servant",
    description:
      "Whoever, being a public servant, commits criminal breach of trust in respect of any property entrusted to him, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-310", "bns-311"],
    keywords: ["public servant", "breach of trust", "section 312", "section 409"],
    updated: "2024-07-01",
  },
  {
    id: "bns-316",
    section: "316",
    act: "BNS",
    crime: "Cheating",
    description:
      "Whoever, by deceiving any person, fraudulently or dishonestly induces the person so deceived to deliver any property to any person, or to consent that any person shall retain any property, shall be punished with imprisonment of either description for a term which may extend to one year, or with fine, or with both.",
    punishment: "Imprisonment up to 1 year, or fine, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-317", "bns-318"],
    keywords: ["cheating", "fraud", "deception", "section 316", "section 420"],
    updated: "2024-07-01",
  },
  {
    id: "bns-317",
    section: "317",
    act: "BNS",
    crime: "Cheating by Personation",
    description:
      "A person is said to cheat by personation if he cheats by pretending to be some other person, or by knowingly substituting one person for another, or representing that he or any other person is a person other than he or such other person really is.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-316", "bns-318"],
    keywords: ["personation", "identity fraud", "cheating", "section 317"],
    updated: "2024-07-01",
  },
  {
    id: "bns-318",
    section: "318",
    act: "BNS",
    crime: "Cheating and Dishonestly Inducing Delivery of Property",
    description:
      "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-316", "bns-317"],
    keywords: ["cheating", "fraud", "property", "section 318", "section 420"],
    updated: "2024-07-01",
  },
  {
    id: "bns-319",
    section: "319",
    act: "BNS",
    crime: "Dishonest Misappropriation of Property possessed by Deceased Person at the time of his Death",
    description:
      "Whoever dishonestly misappropriates or converts to his own use property, knowing that such property was in the possession of a deceased person at the time of his death, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-310", "bns-316"],
    keywords: ["deceased property", "misappropriation", "section 319"],
    updated: "2024-07-01",
  },
  {
    id: "bns-320",
    section: "320",
    act: "BNS",
    crime: "Forgery",
    description:
      "Whoever makes any false documents or false electronic record or part of a document or electronic record, with intent to cause damage or injury, or to support any claim or title, or to cause any person to part with property, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-321", "bns-322"],
    keywords: ["forgery", "fake document", "section 320", "section 463"],
    updated: "2024-07-01",
  },
  {
    id: "bns-321",
    section: "321",
    act: "BNS",
    crime: "Forgery of Record of Court or of Public Register",
    description:
      "Whoever forges a document or an electronic record, purporting to be a record or proceeding of or in a Court of Justice, or a register of birth, marriage or burial, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years or life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-320", "bns-322"],
    keywords: ["court record forgery", "public register", "section 321"],
    updated: "2024-07-01",
  },
  {
    id: "bns-322",
    section: "322",
    act: "BNS",
    crime: "Forgery for Purpose of Cheating",
    description:
      "Whoever commits forgery, intending that the document or electronic record forged shall be used for the purpose of cheating, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-320", "bns-321"],
    keywords: ["forgery", "cheating", "section 322", "section 468"],
    updated: "2024-07-01",
  },
  {
    id: "bns-351",
    section: "351",
    act: "BNS",
    crime: "Criminal Intimidation",
    description:
      "Whoever threatens another with any injury to his person, reputation or property, with intent to cause alarm to that person, or to cause that person to do any act which he is not legally bound to do, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-352", "bns-353"],
    keywords: ["intimidation", "threat", "section 351", "section 506"],
    updated: "2024-07-01",
  },
  {
    id: "bns-352",
    section: "352",
    act: "BNS",
    crime: "Intentional Insult with Intent to Provoke Breach of Peace",
    description:
      "Whoever intentionally insults, and thereby gives provocation to any person, intending or knowing it to be likely that such provocation will cause him to break the public peace, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-351", "bns-353"],
    keywords: ["insult", "provocation", "breach of peace", "section 352", "section 504"],
    updated: "2024-07-01",
  },
  {
    id: "bns-353",
    section: "353",
    act: "BNS",
    crime: "Criminal Defamation",
    description:
      "Whoever, by words either spoken or intended to be read, or by signs or by visible representations, makes or publishes any imputation concerning any person intending to harm, or knowing or having reason to believe that such imputation will harm, the reputation of such person, is said to defame that person.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-351", "bns-352"],
    keywords: ["defamation", "libel", "slander", "section 353", "section 499"],
    updated: "2024-07-01",
  },
  {
    id: "bns-354",
    section: "354",
    act: "BNS",
    crime: "Rioting",
    description:
      "Whoever is guilty of rioting, being armed with a deadly weapon, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-355", "bns-356"],
    keywords: ["rioting", "mob violence", "section 354", "section 147"],
    updated: "2024-07-01",
  },
  {
    id: "bns-355",
    section: "355",
    act: "BNS",
    crime: "Unlawful Assembly",
    description:
      "Whoever being aware of facts which render any assembly an unlawful assembly, intentionally joins that assembly, or continues in it, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    punishment: "Imprisonment up to 6 months, or fine, or both",
    maxPunishment: "6 Months",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-354", "bns-356"],
    keywords: ["unlawful assembly", "mob", "section 355", "section 143"],
    updated: "2024-07-01",
  },
  {
    id: "bns-356",
    section: "356",
    act: "BNS",
    crime: "Affray",
    description:
      "When two or more persons, by fighting in a public place, disturb the public peace, they are said to commit an affray.",
    punishment: "Imprisonment up to 1 month, or fine up to Rs. 100, or both",
    maxPunishment: "1 Month",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-354", "bns-355"],
    keywords: ["affray", "public fight", "section 356", "section 159"],
    updated: "2024-07-01",
  },
  {
    id: "bns-137",
    section: "137",
    act: "BNS",
    crime: "Kidnapping",
    description:
      "Kidnapping is of two kinds: kidnapping from India, and kidnapping from lawful guardianship. Whoever conveys any person beyond the limits of India without the consent of that person, or of some person legally authorised to consent on behalf of that person, is said to kidnap that person from India.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-138", "bns-139", "bns-140"],
    keywords: ["kidnapping", "abduction", "section 137", "section 360", "section 363"],
    updated: "2024-07-01",
  },
  {
    id: "bns-138",
    section: "138",
    act: "BNS",
    crime: "Abduction",
    description:
      "Whoever by force compels, or by any deceitful means induces, any person to go from any place, is said to abduct that person.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-137", "bns-139"],
    keywords: ["abduction", "force", "deceit", "section 138", "section 362"],
    updated: "2024-07-01",
  },
  {
    id: "bns-139",
    section: "139",
    act: "BNS",
    crime: "Kidnapping or Abducting in order to Murder",
    description:
      "Whoever kidnaps or abducts any person in order that such person may be murdered or may be so disposed of as to be put in danger of being murdered, shall be punished with imprisonment for life or rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-137", "bns-138"],
    keywords: ["kidnapping for murder", "abduction for murder", "section 139", "section 364"],
    updated: "2024-07-01",
  },
  {
    id: "bns-140",
    section: "140",
    act: "BNS",
    crime: "Kidnapping or Abducting a Child under Ten Years with Intent to Steal",
    description:
      "Whoever kidnaps or abducts any child under the age of ten years with the intention of taking dishonestly any movable property from the person of such child, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-137", "bns-138"],
    keywords: ["child kidnapping", "theft from child", "section 140", "section 369"],
    updated: "2024-07-01",
  },
  {
    id: "bns-141",
    section: "141",
    act: "BNS",
    crime: "Wrongful Confinement",
    description:
      "Whoever wrongfully restrains any person in such a manner as to prevent that person from proceeding beyond certain circumscribing limits, is said to have wrongfully confined that person.",
    punishment: "Imprisonment up to 1 year, or fine up to Rs. 1000, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-137", "bns-142"],
    keywords: ["wrongful confinement", "false imprisonment", "section 141", "section 342"],
    updated: "2024-07-01",
  },
  {
    id: "bns-142",
    section: "142",
    act: "BNS",
    crime: "Wrongful Confinement for Three or more Days",
    description:
      "Whoever wrongfully confines any person for three days, or more, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-141", "bns-143"],
    keywords: ["wrongful confinement", "false imprisonment", "section 142", "section 343"],
    updated: "2024-07-01",
  },
  {
    id: "bns-143",
    section: "143",
    act: "BNS",
    crime: "Wrongful Confinement to Extort Property",
    description:
      "Whoever wrongfully confines any person for the purpose of extorting from the person confined, or from any person interested in the person confined, any property or valuable security, shall be punished with imprisonment of either description for a term which may extend to three years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-141", "bns-142"],
    keywords: ["wrongful confinement", "extortion", "section 143", "section 347"],
    updated: "2024-07-01",
  },
  {
    id: "bns-64",
    section: "64",
    act: "BNS",
    crime: "Rape",
    description:
      "A man is said to commit rape if he has sexual intercourse with a woman under circumstances falling under any of the six following descriptions: against her will, without her consent, with her consent when consent has been obtained by putting her in fear of death or hurt, etc.",
    punishment: "Rigorous imprisonment for a term which shall not be less than ten years, but which may extend to imprisonment for life, and shall also be liable to fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-65", "bns-66", "bns-67"],
    keywords: ["rape", "sexual assault", "section 64", "section 376"],
    updated: "2024-07-01",
  },
  {
    id: "bns-65",
    section: "65",
    act: "BNS",
    crime: "Punishment for Causing Death or Resulting in Persistent Vegetative State of Victim of Rape",
    description:
      "Whoever commits rape on a woman under sixteen years of age or commits rape causing death or resulting in persistent vegetative state of the victim, shall be punished with rigorous imprisonment for a term which shall not be less than twenty years, but which may extend to imprisonment for life.",
    punishment: "Imprisonment not less than 20 years, may extend to life imprisonment",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-64", "bns-66"],
    keywords: ["rape", "death", "vegetative state", "section 65", "section 376A"],
    updated: "2024-07-01",
  },
  {
    id: "bns-66",
    section: "66",
    act: "BNS",
    crime: "Sexual Intercourse by Husband upon his Wife during Separation",
    description:
      "Whoever has sexual intercourse with his own wife, who is living separately from him under a decree of separation, without her consent, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["bns-64", "bns-65"],
    keywords: ["marital rape", "separation", "section 66", "section 376B"],
    updated: "2024-07-01",
  },
  {
    id: "bns-67",
    section: "67",
    act: "BNS",
    crime: "Sexual Intercourse by a Person in Authority",
    description:
      "Whoever, being in a position of authority or in a fiduciary relationship, commits rape on a woman, shall be punished with rigorous imprisonment for a term which shall not be less than five years, but which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 5 years, up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-64", "bns-65"],
    keywords: ["authority", "rape", "fiduciary", "section 67", "section 376C"],
    updated: "2024-07-01",
  },
  {
    id: "bns-68",
    section: "68",
    act: "BNS",
    crime: "Gang Rape",
    description:
      "Where a woman is raped by one or more persons constituting a group or acting in furtherance of a common intention, each of those persons shall be deemed to have committed the offence of rape and shall be punished with rigorous imprisonment for a term which shall not be less than twenty years, but which may extend to life imprisonment.",
    punishment: "Imprisonment not less than 20 years, may extend to life imprisonment",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-64", "bns-65"],
    keywords: ["gang rape", "group rape", "section 68", "section 376D"],
    updated: "2024-07-01",
  },
  {
    id: "bns-69",
    section: "69",
    act: "BNS",
    crime: "Punishment for Repeat Offenders of Rape",
    description:
      "Whoever has been previously convicted of an offence punishable under this Chapter and is subsequently convicted of an offence punishable under this Chapter, shall be punished with imprisonment for life which shall mean imprisonment for the remainder of that person's natural life, or with death.",
    punishment: "Imprisonment for life or death",
    maxPunishment: "Death",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-64", "bns-68"],
    keywords: ["repeat offender", "rape", "section 69", "section 376E"],
    updated: "2024-07-01",
  },
  {
    id: "bns-70",
    section: "70",
    act: "BNS",
    crime: "Trafficking of Person",
    description:
      "Whoever, for the purpose of exploitation, recruits, transports, harbours, transfers, or receives a person or persons, by using threats, force, coercion, abduction, fraud, deception, abuse of power or vulnerability, shall be punished with rigorous imprisonment for a term which shall not be less than seven years, but which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 7 years, up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-71", "bns-72"],
    keywords: ["trafficking", "human trafficking", "section 70", "section 370"],
    updated: "2024-07-01",
  },
  {
    id: "bns-71",
    section: "71",
    act: "BNS",
    crime: "Exploitation of a Trafficked Person",
    description:
      "Whoever, knowingly or having reason to believe that a minor or person has been trafficked, engages such person for sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than five years, but which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 5 years, up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-70", "bns-72"],
    keywords: ["exploitation", "trafficking", "section 71", "section 370A"],
    updated: "2024-07-01",
  },
  {
    id: "bns-72",
    section: "72",
    act: "BNS",
    crime: "Habitual Dealing in Slaves",
    description:
      "Whoever habitually imports, exports, removes, buys, sells, traffics or deals in slaves, shall be punished with imprisonment for life, or with imprisonment of either description for a term not exceeding ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-70", "bns-71"],
    keywords: ["slavery", "slave trade", "section 72", "section 370"],
    updated: "2024-07-01",
  },
  {
    id: "bns-73",
    section: "73",
    act: "BNS",
    crime: "Unnatural Offences",
    description:
      "Whoever voluntarily has carnal intercourse against the order of nature with any man, woman or animal, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-74"],
    keywords: ["unnatural offence", "sodomy", "section 73", "section 377"],
    updated: "2024-07-01",
  },
  {
    id: "bns-74",
    section: "74",
    act: "BNS",
    crime: "Voyeurism",
    description:
      "Whoever watches, or captures the image of a woman engaging in a private act in circumstances where she would usually have the expectation of not being observed, shall be punished on first conviction with imprisonment of either description for a term which shall not be less than one year, but which may extend to three years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 1 year, up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-73", "bns-75"],
    keywords: ["voyeurism", "peeping", "section 74", "section 354C"],
    updated: "2024-07-01",
  },
  {
    id: "bns-75",
    section: "75",
    act: "BNS",
    crime: "Stalking",
    description:
      "Any man who follows a woman and contacts, or attempts to contact such woman to foster personal interaction repeatedly despite a clear indication of disinterest by such woman, shall be punished with imprisonment of either description for a term which may extend to five years, or with fine, or with both.",
    punishment: "Imprisonment up to 5 years, or fine, or both",
    maxPunishment: "5 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["bns-74", "bns-121"],
    keywords: ["stalking", "following", "section 75", "section 354D"],
    updated: "2024-07-01",
  },
  {
    id: "bns-76",
    section: "76",
    act: "BNS",
    crime: "Acid Attack",
    description:
      "Whoever burns or maims or disfigures or disables any part or parts of the body of a person or causes grievous hurt by throwing acid on or by administering acid to that person, with the intention of causing or with the knowledge that he is likely to cause such injury or hurt, shall be punished with imprisonment of either description for a term which shall not be less than ten years but which may extend to imprisonment for life, and with fine.",
    punishment: "Imprisonment not less than 10 years, may extend to life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["bns-64", "bns-116"],
    keywords: ["acid attack", "acid", "burn", "section 76", "section 326A"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-302",
    section: "302",
    act: "IPC",
    crime: "Murder",
    description:
      "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.",
    punishment: "Death or imprisonment for life, and fine",
    maxPunishment: "Death",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-304", "ipc-307"],
    keywords: ["murder", "kill", "homicide", "death", "section 302"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-304",
    section: "304",
    act: "IPC",
    crime: "Culpable Homicide not amounting to Murder",
    description:
      "Whoever commits culpable homicide not amounting to murder shall be punished with imprisonment for life, or imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years or life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-302", "ipc-307"],
    keywords: ["culpable homicide", "manslaughter", "section 304"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-307",
    section: "307",
    act: "IPC",
    crime: "Attempt to Murder",
    description:
      "Whoever attempts to commit murder shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-302", "ipc-304"],
    keywords: ["attempt to murder", "section 307"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376",
    section: "376",
    act: "IPC",
    crime: "Rape",
    description:
      "Whoever commits rape shall be punished with rigorous imprisonment for a term which shall not be less than ten years, but which may extend to imprisonment for life, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 10 years, may extend to life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376A", "ipc-376B", "ipc-376C"],
    keywords: ["rape", "sexual assault", "section 376"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376A",
    section: "376A",
    act: "IPC",
    crime: "Punishment for Causing Death or Resulting in Persistent Vegetative State of Victim of Rape",
    description:
      "Whoever commits rape causing death or resulting in persistent vegetative state of the victim, shall be punished with rigorous imprisonment for a term which shall not be less than twenty years, but which may extend to imprisonment for life.",
    punishment: "Imprisonment not less than 20 years, may extend to life imprisonment",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376", "ipc-376B"],
    keywords: ["rape", "death", "vegetative state", "section 376A"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376B",
    section: "376B",
    act: "IPC",
    crime: "Sexual Intercourse by Husband upon his Wife during Separation",
    description:
      "Whoever has sexual intercourse with his own wife, who is living separately from him under a decree of separation, without her consent, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-376", "ipc-376A"],
    keywords: ["marital rape", "separation", "section 376B"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376C",
    section: "376C",
    act: "IPC",
    crime: "Sexual Intercourse by a Person in Authority",
    description:
      "Whoever, being in a position of authority or in a fiduciary relationship, commits rape on a woman, shall be punished with rigorous imprisonment for a term which shall not be less than five years, but which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 5 years, up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376", "ipc-376A"],
    keywords: ["authority", "rape", "fiduciary", "section 376C"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-363",
    section: "363",
    act: "IPC",
    crime: "Kidnapping",
    description:
      "Whoever kidnaps any person from India or from lawful guardianship, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-364", "ipc-365", "ipc-366"],
    keywords: ["kidnapping", "abduction", "section 363"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-364",
    section: "364",
    act: "IPC",
    crime: "Kidnapping or Abducting in order to Murder",
    description:
      "Whoever kidnaps or abducts any person in order that such person may be murdered or may be so disposed of as to be put in danger of being murdered, shall be punished with imprisonment for life or rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-363", "ipc-365"],
    keywords: ["kidnapping for murder", "abduction for murder", "section 364"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-365",
    section: "365",
    act: "IPC",
    crime: "Kidnapping or Abducting with Intent Secretly and Wrongfully to Confine Person",
    description:
      "Whoever kidnaps or abducts any person with intent to cause that person to be secretly and wrongfully confined, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-363", "ipc-364"],
    keywords: ["kidnapping", "wrongful confinement", "section 365"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-366",
    section: "366",
    act: "IPC",
    crime: "Kidnapping, Abducting or Inducing Woman to Compel her Marriage",
    description:
      "Whoever kidnaps or abducts any woman with intent that she may be compelled, or knowing it to be likely that she will be compelled, to marry any person against her will, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-363", "ipc-365"],
    keywords: ["forced marriage", "kidnapping", "section 366"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-379",
    section: "379",
    act: "IPC",
    crime: "Theft",
    description:
      "Whoever, intending to take dishonestly any movable property out of the possession of any person without that person's consent, moves that property in order to such taking, is said to commit theft.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-380", "ipc-381", "ipc-382"],
    keywords: ["theft", "stealing", "robbery", "section 379"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-380",
    section: "380",
    act: "IPC",
    crime: "Theft in Dwelling House",
    description:
      "Whoever commits theft in any building, tent or vessel, which building, tent or vessel is used as a human dwelling, or used for the custody of property, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-379", "ipc-381"],
    keywords: ["house theft", "dwelling", "burglary", "section 380"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-381",
    section: "381",
    act: "IPC",
    crime: "Theft by Clerk or Servant of Property in Possession of Master",
    description:
      "Whoever, being a clerk or servant or being employed in the capacity of a clerk or servant, commits theft in respect of any property in the possession of his master or employer, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-379", "ipc-380"],
    keywords: ["clerk theft", "servant theft", "embezzlement", "section 381"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-382",
    section: "382",
    act: "IPC",
    crime: "Theft after Preparation made for Causing Death, Hurt or Restraint",
    description:
      "Whoever commits theft, having made preparation for causing death, or hurt, or restraint, or fear of death, or of hurt, or of restraint, to any person, in order to the committing of such theft, or in order to the retaining of such property, shall be punished with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-379", "ipc-380"],
    keywords: ["preparation", "theft", "violence", "section 382"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-392",
    section: "392",
    act: "IPC",
    crime: "Robbery",
    description:
      "Whoever commits robbery shall be punished with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine; and if the robbery be committed on the highway after sunset and before sunrise, the imprisonment may extend to fourteen years.",
    punishment: "Imprisonment up to 10 years (14 on highway at night), and fine",
    maxPunishment: "14 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-379", "ipc-393"],
    keywords: ["robbery", "dacoity", "highway robbery", "section 392"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-393",
    section: "393",
    act: "IPC",
    crime: "Attempt to Commit Robbery",
    description:
      "Whoever attempts to commit robbery shall be punished with rigorous imprisonment for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-392", "ipc-394"],
    keywords: ["attempt", "robbery", "section 393"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-394",
    section: "394",
    act: "IPC",
    crime: "Voluntarily Causing Hurt in Committing Robbery",
    description:
      "If any person, in committing or in attempting to commit robbery, voluntarily causes hurt, such person, and any other person jointly concerned in committing or attempting to commit such robbery, shall be punished with imprisonment for life, or with rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-392", "ipc-393"],
    keywords: ["robbery", "hurt", "violence", "section 394"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-395",
    section: "395",
    act: "IPC",
    crime: "Dacoity",
    description:
      "When five or more persons conjointly commit or attempt to commit a robbery, or where the whole number of persons conjointly committing or attempting to commit a robbery, and persons present and aiding such commission or attempt, amount to five or more, every person so committing, attempting or aiding, is said to commit dacoity.",
    punishment: "Imprisonment for life, or rigorous imprisonment up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-392", "ipc-396"],
    keywords: ["dacoity", "gang robbery", "section 395"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-396",
    section: "396",
    act: "IPC",
    crime: "Dacoity with Murder",
    description:
      "If any one of five or more persons, who are conjointly committing dacoity, commits murder in so committing dacoity, every one of those persons shall be punished with death, or imprisonment for life, or rigorous imprisonment for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Death, or imprisonment for life, or up to 10 years, and fine",
    maxPunishment: "Death",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-395", "ipc-302"],
    keywords: ["dacoity", "murder", "gang", "section 396"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-403",
    section: "403",
    act: "IPC",
    crime: "Dishonest Misappropriation of Property",
    description:
      "Whoever dishonestly misappropriates or converts to his own use any movable property, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-406", "ipc-407"],
    keywords: ["misappropriation", "embezzlement", "section 403"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-406",
    section: "406",
    act: "IPC",
    crime: "Criminal Breach of Trust",
    description:
      "Whoever, being in any manner entrusted with property, or with any dominion over property, dishonestly misappropriates or converts to his own use that property, or dishonestly uses or disposes of that property in violation of any direction of law prescribing the mode in which such trust is to be discharged, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-403", "ipc-407"],
    keywords: ["breach of trust", "trust", "section 406"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-407",
    section: "407",
    act: "IPC",
    crime: "Criminal Breach of Trust by Carrier",
    description:
      "Whoever, being entrusted with property as a carrier, wharfinger or warehouse-keeper, commits criminal breach of trust in respect of such property, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-403", "ipc-406"],
    keywords: ["carrier", "breach of trust", "warehouse", "section 407"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-409",
    section: "409",
    act: "IPC",
    crime: "Criminal Breach of Trust by Public Servant",
    description:
      "Whoever, being a public servant, commits criminal breach of trust in respect of any property entrusted to him, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-406", "ipc-407"],
    keywords: ["public servant", "breach of trust", "section 409"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-420",
    section: "420",
    act: "IPC",
    crime: "Cheating and Dishonestly Inducing Delivery of Property",
    description:
      "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-406", "ipc-417"],
    keywords: ["cheating", "fraud", "property", "section 420"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-417",
    section: "417",
    act: "IPC",
    crime: "Punishment for Cheating",
    description:
      "Whoever cheats shall be punished with imprisonment of either description for a term which may extend to one year, or with fine, or with both.",
    punishment: "Imprisonment up to 1 year, or fine, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-420", "ipc-418"],
    keywords: ["cheating", "fraud", "section 417"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-418",
    section: "418",
    act: "IPC",
    crime: "Cheating with Knowledge that Wrongful Loss may Ensue to Person whose Interest Offender is Bound to Protect",
    description:
      "Whoever cheats with the knowledge that he is likely thereby to cause wrongful loss to a person whose interest in the transaction to which the cheating relates, he was bound, either by law or by a legal contract, to protect, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-417", "ipc-420"],
    keywords: ["cheating", "wrongful loss", "section 418"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-463",
    section: "463",
    act: "IPC",
    crime: "Forgery",
    description:
      "Whoever makes any false documents or false electronic record or part of a document or electronic record, with intent to cause damage or injury, or to support any claim or title, or to cause any person to part with property, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-464", "ipc-465"],
    keywords: ["forgery", "fake document", "section 463"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-464",
    section: "464",
    act: "IPC",
    crime: "Making a False Document",
    description:
      "A person is said to make a false document or false electronic record who dishonestly or fraudulently makes, signs, seals or executes a document or electronic record or part of a document or electronic record.",
    punishment: "As per the offence committed using the false document",
    maxPunishment: "Varies",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-463", "ipc-465"],
    keywords: ["false document", "forgery", "section 464"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-465",
    section: "465",
    act: "IPC",
    crime: "Punishment for Forgery",
    description:
      "Whoever commits forgery shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-463", "ipc-464"],
    keywords: ["forgery", "fake", "section 465"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-468",
    section: "468",
    act: "IPC",
    crime: "Forgery for Purpose of Cheating",
    description:
      "Whoever commits forgery, intending that the document or electronic record forged shall be used for the purpose of cheating, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-463", "ipc-465"],
    keywords: ["forgery", "cheating", "section 468"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-506",
    section: "506",
    act: "IPC",
    crime: "Punishment for Criminal Intimidation",
    description:
      "Whoever commits the offence of criminal intimidation shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-504", "ipc-507"],
    keywords: ["intimidation", "threat", "section 506"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-504",
    section: "504",
    act: "IPC",
    crime: "Intentional Insult with Intent to Provoke Breach of Peace",
    description:
      "Whoever intentionally insults, and thereby gives provocation to any person, intending or knowing it to be likely that such provocation will cause him to break the public peace, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-506", "ipc-505"],
    keywords: ["insult", "provocation", "breach of peace", "section 504"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-499",
    section: "499",
    act: "IPC",
    crime: "Defamation",
    description:
      "Whoever, by words either spoken or intended to be read, or by signs or by visible representations, makes or publishes any imputation concerning any person intending to harm, or knowing or having reason to believe that such imputation will harm, the reputation of such person, is said to defame that person.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-500", "ipc-501"],
    keywords: ["defamation", "libel", "slander", "section 499"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-500",
    section: "500",
    act: "IPC",
    crime: "Punishment for Defamation",
    description:
      "Whoever defames another shall be punished with simple imprisonment for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-499", "ipc-501"],
    keywords: ["defamation", "punishment", "section 500"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-147",
    section: "147",
    act: "IPC",
    crime: "Punishment for Rioting",
    description:
      "Whoever is guilty of rioting, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-148", "ipc-149"],
    keywords: ["rioting", "mob violence", "section 147"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-148",
    section: "148",
    act: "IPC",
    crime: "Rioting, armed with Deadly Weapon",
    description:
      "Whoever is guilty of rioting, being armed with a deadly weapon or with anything which, used as a weapon of offence, is likely to cause death, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-147", "ipc-149"],
    keywords: ["rioting", "weapon", "mob", "section 148"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-149",
    section: "149",
    act: "IPC",
    crime: "Every Member of Unlawful Assembly guilty of Offence committed in Prosecution of Common Object",
    description:
      "If an offence is committed by any member of an unlawful assembly in prosecution of the common object of that assembly, or such as the members of that assembly knew to be likely to be committed in prosecution of that object, every person who, at the time of the committing of that offence, is a member of the same assembly, is guilty of that offence.",
    punishment: "Same as the offence committed",
    maxPunishment: "Same as offence",
    bailable: "Depends on offence",
    cognizable: "Depends on offence",
    related: ["ipc-147", "ipc-148"],
    keywords: ["unlawful assembly", "common object", "section 149"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-143",
    section: "143",
    act: "IPC",
    crime: "Punishment for Unlawful Assembly",
    description:
      "Whoever being aware of facts which render any assembly an unlawful assembly, intentionally joins that assembly, or continues in it, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both.",
    punishment: "Imprisonment up to 6 months, or fine, or both",
    maxPunishment: "6 Months",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-147", "ipc-149"],
    keywords: ["unlawful assembly", "mob", "section 143"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-341",
    section: "341",
    act: "IPC",
    crime: "Wrongful Restraint",
    description:
      "Whoever voluntarily obstructs any person so as to prevent that person from proceeding in any direction in which that person has a right to proceed, shall be punished with simple imprisonment for a term which may extend to one month, or with fine which may extend to five hundred rupees, or with both.",
    punishment: "Imprisonment up to 1 month, or fine up to Rs. 500, or both",
    maxPunishment: "1 Month",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-342", "ipc-343"],
    keywords: ["wrongful restraint", "obstruction", "section 341"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-342",
    section: "342",
    act: "IPC",
    crime: "Wrongful Confinement",
    description:
      "Whoever wrongfully restrains any person in such a manner as to prevent that person from proceeding beyond certain circumscribing limits, is said to have wrongfully confined that person.",
    punishment: "Imprisonment up to 1 year, or fine up to Rs. 1000, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-341", "ipc-343"],
    keywords: ["wrongful confinement", "false imprisonment", "section 342"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-343",
    section: "343",
    act: "IPC",
    crime: "Wrongful Confinement for Three or more Days",
    description:
      "Whoever wrongfully confines any person for three days, or more, shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both.",
    punishment: "Imprisonment up to 2 years, or fine, or both",
    maxPunishment: "2 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-341", "ipc-342"],
    keywords: ["wrongful confinement", "false imprisonment", "section 343"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-354",
    section: "354",
    act: "IPC",
    crime: "Assault or Criminal Force to Woman with Intent to Outrage her Modesty",
    description:
      "Whoever assaults or uses criminal force to any woman, intending to outrage or knowing it to be likely that he will thereby outrage her modesty, shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 5 years, and fine",
    maxPunishment: "5 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-354A", "ipc-354B", "ipc-354C"],
    keywords: ["outrage modesty", "assault on woman", "molestation", "section 354"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-354A",
    section: "354A",
    act: "IPC",
    crime: "Sexual Harassment",
    description:
      "A man committing any of the following acts: physical contact and advances involving unwelcome and explicit sexual overtures, or a demand or request for sexual favours, or making sexually coloured remarks, shall be punished with rigorous imprisonment for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-354", "ipc-354B"],
    keywords: ["sexual harassment", "workplace harassment", "section 354A"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-354B",
    section: "354B",
    act: "IPC",
    crime: "Assault or Use of Criminal Force to Woman with Intent to Disrobe",
    description:
      "Any man who assaults or uses criminal force to any woman or abets such act with the intention of disrobing or compelling her to be naked, shall be punished with imprisonment of either description for a term which shall not be less than three years but which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 3 years, up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-354", "ipc-354A"],
    keywords: ["disrobe", "assault", "woman", "section 354B"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-354C",
    section: "354C",
    act: "IPC",
    crime: "Voyeurism",
    description:
      "Any man who watches, or captures the image of a woman engaging in a private act in circumstances where she would usually have the expectation of not being observed, shall be punished on first conviction with imprisonment of either description for a term which shall not be less than one year, but which may extend to three years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 1 year, up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-354", "ipc-354D"],
    keywords: ["voyeurism", "peeping", "section 354C"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-354D",
    section: "354D",
    act: "IPC",
    crime: "Stalking",
    description:
      "Any man who follows a woman and contacts, or attempts to contact such woman to foster personal interaction repeatedly despite a clear indication of disinterest by such woman, shall be punished with imprisonment of either description for a term which may extend to five years, or with fine, or with both.",
    punishment: "Imprisonment up to 5 years, or fine, or both",
    maxPunishment: "5 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-354", "ipc-354C"],
    keywords: ["stalking", "following", "harassment", "section 354D"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-323",
    section: "323",
    act: "IPC",
    crime: "Punishment for Voluntarily Causing Hurt",
    description:
      "Whoever, except in the case provided for by section 334, voluntarily causes hurt, shall be punished with imprisonment of either description for a term which may extend to one year, or with fine which may extend to one thousand rupees, or with both.",
    punishment: "Imprisonment up to 1 year, or fine up to Rs. 1000, or both",
    maxPunishment: "1 Year",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-324", "ipc-325"],
    keywords: ["hurt", "assault", "voluntarily causing hurt", "section 323"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-324",
    section: "324",
    act: "IPC",
    crime: "Voluntarily Causing Hurt by Dangerous Weapons or Means",
    description:
      "Whoever, except in the case provided for by section 334, voluntarily causes hurt by means of any instrument for shooting, stabbing or cutting, or any instrument which, used as a weapon of offence, is likely to cause death, shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    punishment: "Imprisonment up to 3 years, or fine, or both",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Cognizable",
    related: ["ipc-323", "ipc-325"],
    keywords: ["dangerous weapon", "hurt", "weapon", "section 324"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-325",
    section: "325",
    act: "IPC",
    crime: "Punishment for Voluntarily Causing Grievous Hurt",
    description:
      "Whoever, except in the case provided for by section 335, voluntarily causes grievous hurt, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-323", "ipc-324"],
    keywords: ["grievous hurt", "serious injury", "section 325"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-326",
    section: "326",
    act: "IPC",
    crime: "Voluntarily Causing Grievous Hurt by Dangerous Weapons or Means",
    description:
      "Whoever, except in the case provided for by section 335, voluntarily causes grievous hurt by means of any instrument for shooting, stabbing or cutting, or any instrument which, used as a weapon of offence, is likely to cause death, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-325", "ipc-326A"],
    keywords: ["grievous hurt", "weapon", "serious injury", "section 326"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-326A",
    section: "326A",
    act: "IPC",
    crime: "Voluntarily Causing Grievous Hurt by Use of Acid",
    description:
      "Whoever burns or maims or disfigures or disables any part or parts of the body of a person or causes grievous hurt by throwing acid on or by administering acid to that person, with the intention of causing or with the knowledge that he is likely to cause such injury or hurt, shall be punished with imprisonment of either description for a term which shall not be less than ten years but which may extend to imprisonment for life, and with fine.",
    punishment: "Imprisonment not less than 10 years, may extend to life imprisonment, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-326", "ipc-326B"],
    keywords: ["acid attack", "acid", "burn", "section 326A"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-326B",
    section: "326B",
    act: "IPC",
    crime: "Voluntarily Throwing or Attempting to Throw Acid",
    description:
      "Whoever throws or attempts to throw acid on any person or attempts to administer acid to any person, or attempts to put any person in fear of injury by acid, shall be punished with imprisonment of either description for a term which shall not be less than five years but which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 5 years, up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-326A", "ipc-326"],
    keywords: ["acid attack", "attempt", "acid", "section 326B"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-370",
    section: "370",
    act: "IPC",
    crime: "Trafficking of Person",
    description:
      "Whoever, for the purpose of exploitation, recruits, transports, harbours, transfers, or receives a person or persons, by using threats, force, coercion, abduction, fraud, deception, abuse of power or vulnerability, shall be punished with rigorous imprisonment for a term which shall not be less than seven years, but which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 7 years, up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-370A", "ipc-372"],
    keywords: ["trafficking", "human trafficking", "section 370"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-370A",
    section: "370A",
    act: "IPC",
    crime: "Exploitation of a Trafficked Person",
    description:
      "Whoever, knowingly or having reason to believe that a minor or person has been trafficked, engages such person for sexual exploitation, shall be punished with rigorous imprisonment for a term which shall not be less than five years, but which may extend to seven years, and shall also be liable to fine.",
    punishment: "Imprisonment not less than 5 years, up to 7 years, and fine",
    maxPunishment: "7 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-370", "ipc-372"],
    keywords: ["exploitation", "trafficking", "section 370A"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-372",
    section: "372",
    act: "IPC",
    crime: "Selling Minor for Purposes of Prostitution",
    description:
      "Whoever sells, lets to hire, or otherwise disposes of any person under the age of eighteen years with intent that such person shall at any time be employed or used for the purpose of prostitution or illicit intercourse, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment up to 10 years, and fine",
    maxPunishment: "10 Years",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-370", "ipc-370A"],
    keywords: ["prostitution", "minor", "selling", "section 372"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376D",
    section: "376D",
    act: "IPC",
    crime: "Gang Rape",
    description:
      "Where a woman is raped by one or more persons constituting a group or acting in furtherance of a common intention, each of those persons shall be deemed to have committed the offence of rape and shall be punished with rigorous imprisonment for a term which shall not be less than twenty years, but which may extend to imprisonment for life.",
    punishment: "Imprisonment not less than 20 years, may extend to life imprisonment",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376", "ipc-376A"],
    keywords: ["gang rape", "group rape", "section 376D"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-376E",
    section: "376E",
    act: "IPC",
    crime: "Punishment for Repeat Offenders of Rape",
    description:
      "Whoever has been previously convicted of an offence punishable under this Chapter and is subsequently convicted of an offence punishable under this Chapter, shall be punished with imprisonment for life which shall mean imprisonment for the remainder of that person's natural life, or with death.",
    punishment: "Imprisonment for life or death",
    maxPunishment: "Death",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376", "ipc-376D"],
    keywords: ["repeat offender", "rape", "section 376E"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-377",
    section: "377",
    act: "IPC",
    crime: "Unnatural Offences",
    description:
      "Whoever voluntarily has carnal intercourse against the order of nature with any man, woman or animal, shall be punished with imprisonment for life, or with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    punishment: "Imprisonment for life or up to 10 years, and fine",
    maxPunishment: "Life Imprisonment",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    related: ["ipc-376"],
    keywords: ["unnatural offence", "sodomy", "section 377"],
    updated: "2024-07-01",
  },
  {
    id: "ipc-509",
    section: "509",
    act: "IPC",
    crime: "Word, Gesture or Act Intended to Insult the Modesty of a Woman",
    description:
      "Whoever, intending to insult the modesty of any woman, utters any word, makes any sound or gesture, or exhibits any object, intending that such word or sound shall be heard, or that such gesture or object shall be seen, by such woman, shall be punished with simple imprisonment for a term which may extend to three years, and also with fine.",
    punishment: "Imprisonment up to 3 years, and fine",
    maxPunishment: "3 Years",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    related: ["ipc-354", "ipc-354A"],
    keywords: ["insult modesty", "woman", "gesture", "section 509"],
    updated: "2024-07-01",
  },
];



// === Telangana districts ===
const TELANGANA_DISTRICTS = [
  { name: "Adilabad", lat: 19.6667, lon: 78.5333 },
  { name: "Bhadradri Kothagudem", lat: 17.5500, lon: 80.6167 },
  { name: "Hanamkonda", lat: 18.0000, lon: 79.5667 },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867 },
  { name: "Jagtial", lat: 18.7833, lon: 78.9167 },
  { name: "Jangaon", lat: 17.7167, lon: 79.1500 },
  { name: "Jayashankar Bhupalpally", lat: 18.4167, lon: 79.9333 },
  { name: "Jogulamba Gadwal", lat: 16.2333, lon: 77.8000 },
  { name: "Kamareddy", lat: 18.3167, lon: 78.3333 },
  { name: "Karimnagar", lat: 18.4386, lon: 79.1288 },
  { name: "Khammam", lat: 17.2473, lon: 80.1514 },
  { name: "Kumuram Bheem Asifabad", lat: 19.3667, lon: 79.2833 },
  { name: "Mahabubabad", lat: 17.6000, lon: 80.0000 },
  { name: "Mahabubnagar", lat: 16.7375, lon: 78.0079 },
  { name: "Mancherial", lat: 18.8714, lon: 79.4444 },
  { name: "Medak", lat: 18.0500, lon: 78.2667 },
  { name: "Medchal-Malkajgiri", lat: 17.6333, lon: 78.4833 },
  { name: "Mulugu", lat: 18.1833, lon: 80.0333 },
  { name: "Nagarkurnool", lat: 16.4833, lon: 78.3167 },
  { name: "Nalgonda", lat: 17.0575, lon: 79.2674 },
  { name: "Narayanpet", lat: 16.7500, lon: 77.5000 },
  { name: "Nirmal", lat: 19.0950, lon: 78.3431 },
  { name: "Nizamabad", lat: 18.6725, lon: 78.0941 },
  { name: "Peddapalli", lat: 18.6167, lon: 79.3833 },
  { name: "Rajanna Sircilla", lat: 18.3833, lon: 78.8167 },
  { name: "Ranga Reddy", lat: 17.4000, lon: 78.4833 },
  { name: "Sangareddy", lat: 17.6244, lon: 78.0867 },
  { name: "Siddipet", lat: 18.1018, lon: 78.8521 },
  { name: "Suryapet", lat: 17.1397, lon: 79.6228 },
  { name: "Vikarabad", lat: 17.3367, lon: 77.9000 },
  { name: "Wanaparthy", lat: 16.3617, lon: 78.0633 },
  { name: "Warangal", lat: 17.9689, lon: 79.5941 },
  { name: "Yadadri Bhuvanagiri", lat: 17.5667, lon: 78.9500 },
];

// === storage ===
// storage.js - LocalStorage utilities for LegalAssist India

const Storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clear() {
    localStorage.clear();
  },
};


// === favorites ===
// favorites.js - Favorites module for LegalAssist India



const FAVORITES_KEY = 'la-favorites';

function getFavorites() {
  return Storage.get(FAVORITES_KEY, []);
}

function addFavorite(id) {
  const favs = getFavorites();
  if (!favs.includes(id)) {
    favs.push(id);
    Storage.set(FAVORITES_KEY, favs);
  }
}

function removeFavorite(id) {
  const favs = getFavorites().filter(f => f !== id);
  Storage.set(FAVORITES_KEY, favs);
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    removeFavorite(id);
    return false;
  }
  addFavorite(id);
  return true;
}
// === search ===
// search.js - Search utilities for LegalAssist India

function fuzzySearch(query, items, fields) {
  if (!query || !query.trim()) return items;
  const q = query.toLowerCase().trim();
  return items.filter(item => {
    return fields.some(field => {
      const value = item[field];
      if (Array.isArray(value)) {
        return value.some(v => String(v).toLowerCase().includes(q));
      }
      return String(value).toLowerCase().includes(q);
    });
  });
}

function highlightText(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
// === location ===
// location.js - Location services for LegalAssist India

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 }
    );
  });
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchNearbyLawyers(lat, lon, radius = 5000) {
  const query = `[out:json];node(around:${radius},${lat},${lon})["office"="lawyer"];out body;`;
  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: query,
  });
  const data = await res.json();
  return data.elements || [];
}

async function fetchNearbyCourts(lat, lon, radius = 10000) {
  const query = `[out:json];node(around:${radius},${lat},${lon})["amenity"="courthouse"];out body;`;
  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: query,
  });
  const data = await res.json();
  return data.elements || [];
}
// === pdf ===
// pdf.js - PDF generation utilities for LegalAssist India

function generateLawPDF(item) {
  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${item.act} Section ${item.section} - LegalAssist India</title>
<style>
  @page { margin: 2cm; }
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 0; max-width: 700px; margin: 0 auto; color: #0f231c; }
  .header { text-align: center; border-bottom: 3px solid #e08e0b; padding-bottom: 20px; margin-bottom: 30px; }
  .header h1 { font-size: 28px; margin: 0; color: #0f231c; }
  .header .badge { display: inline-block; padding: 4px 14px; border-radius: 20px; background: #0b3d2e; color: #fff; font-size: 13px; margin-top: 8px; }
  .section-title { font-size: 22px; color: #e08e0b; margin: 24px 0 8px; }
  .field { margin-bottom: 16px; }
  .field-label { font-weight: 700; color: #444; display: block; margin-bottom: 4px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
  .field-value { font-size: 15px; line-height: 1.6; }
  .tags { margin: 16px 0; }
  .tag { display: inline-block; padding: 5px 14px; border-radius: 4px; font-size: 13px; margin-right: 8px; font-weight: 600; }
  .tag.bailable { background: #e8f5e9; color: #2e7d32; }
  .tag.non-bailable { background: #ffebee; color: #c62828; }
  .tag.cognizable { background: #e3f2fd; color: #1565c0; }
  .tag.non-cognizable { background: #fff3e0; color: #ef6c00; }
  .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 11px; color: #888; text-align: center; }
  .related { margin-top: 20px; }
  .related-chip { display: inline-block; padding: 4px 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 12px; margin-right: 6px; margin-bottom: 6px; }
</style>
</head>
<body>
  <div class="header">
    <h1>${item.act} Section ${item.section}</h1>
    <div class="badge">${item.crime}</div>
  </div>

  <div class="field">
    <span class="field-label">Description</span>
    <div class="field-value">${item.description}</div>
  </div>

  <div class="field">
    <span class="field-label">Punishment</span>
    <div class="field-value">${item.punishment}</div>
  </div>

  <div class="field">
    <span class="field-label">Maximum Punishment</span>
    <div class="field-value" style="font-weight:700;color:#c62828;">${item.maxPunishment}</div>
  </div>

  <div class="tags">
    <span class="tag ${item.bailable === 'Bailable' ? 'bailable' : 'non-bailable'}">${item.bailable}</span>
    <span class="tag ${item.cognizable === 'Cognizable' ? 'cognizable' : 'non-cognizable'}">${item.cognizable}</span>
  </div>

  <div class="field">
    <span class="field-label">Last Updated</span>
    <div class="field-value">${item.updated}</div>
  </div>

  <div class="footer">
    Generated by LegalAssist India &mdash; legalassist.in<br>
    This document is for informational purposes only and does not constitute legal advice.
  </div>
</body>
</html>`;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  setTimeout(() => win.print(), 500);
}
// === app ===

const app = {
  data: legalData,
  currentFilter: 'all',
  currentSearch: '',
  currentDetail: null,

  init() {
    this.initTheme();
    this.initNavbar();
    this.initSearch();
    this.initFilters();
    this.initQuickChips();
    this.initParticles();
    this.initScrollAnimations();
    this.initCounters();
    this.renderResults(this.data);
    this.renderEmergency();
    this.updateFavoritesUI();
    this.updateRecentUI();
    this.initMobileNav();
    this.initShareModal();
    this.initBackButton();
  },

  // Theme
  initTheme() {
    const saved = localStorage.getItem('la-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
      btn.addEventListener('click', () => {
        const nowDark = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', nowDark);
        localStorage.setItem('la-theme', nowDark ? 'dark' : 'light');
        btn.innerHTML = nowDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
      });
    }
  },

  // Navbar scroll effect
  initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  },

  // Mobile nav
  initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('active');
        toggle.classList.toggle('active');
      });
      links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          links.classList.remove('active');
          toggle.classList.remove('active');
        });
      });
    }
  },

  // Search
  initSearch() {
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClear');
    const suggestions = document.getElementById('searchSuggestions');

    if (!input) return;

    input.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      this.currentSearch = query;
      clearBtn.style.display = query ? 'flex' : 'none';

      if (query.length > 0) {
        const matches = this.data.filter(item =>
          item.crime.toLowerCase().includes(query) ||
          item.section.toLowerCase().includes(query) ||
          item.act.toLowerCase().includes(query) ||
          item.keywords.some(k => k.toLowerCase().includes(query))
        ).slice(0, 8);
        this.renderSuggestions(matches, query);
      } else {
        suggestions.style.display = 'none';
        this.renderResults(this.getFilteredData());
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        suggestions.style.display = 'none';
        this.performSearch(input.value.trim());
      }
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.style.display = 'none';
      suggestions.style.display = 'none';
      this.currentSearch = '';
      this.renderResults(this.getFilteredData());
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        suggestions.style.display = 'none';
      }
    });
  },

  renderSuggestions(matches, query) {
    const container = document.getElementById('searchSuggestions');
    if (!matches.length) {
      container.innerHTML = '<div class="suggestion-item no-match">No matches found</div>';
      container.style.display = 'block';
      return;
    }
    container.innerHTML = matches.map(item => `
      <div class="suggestion-item" data-id="${item.id}">
        <div class="suggestion-left">
          <span class="suggestion-section">${item.act} ${item.section}</span>
          <span class="suggestion-crime">${this.highlightMatch(item.crime, query)}</span>
        </div>
        <i class="fas fa-arrow-right suggestion-arrow"></i>
      </div>
    `).join('');
    container.style.display = 'block';

    container.querySelectorAll('.suggestion-item').forEach(el => {
      if (el.classList.contains('no-match')) return;
      el.addEventListener('click', () => {
        const id = el.dataset.id;
        this.showDetail(id);
        container.style.display = 'none';
        this.addToRecent(item => item.id === id ? item.crime : null);
      });
    });
  },

  highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  },

  performSearch(query) {
    if (!query) {
      this.renderResults(this.getFilteredData());
      return;
    }
    const q = query.toLowerCase();
    const results = this.data.filter(item =>
      item.crime.toLowerCase().includes(q) ||
      item.section.toLowerCase().includes(q) ||
      item.act.toLowerCase().includes(q) ||
      item.keywords.some(k => k.toLowerCase().includes(q))
    );
    this.addToRecent(query);
    this.renderResults(results);
    document.getElementById('resultsTitle').textContent = `Search Results for "${query}"`;
    document.getElementById('resultsSubtitle').textContent = `${results.length} section${results.length !== 1 ? 's' : ''} found`;
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
  },

  // Filters
  initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderResults(this.getFilteredData());
      });
    });
  },

  getFilteredData() {
    let data = this.data;
    if (this.currentFilter !== 'all') {
      const f = this.currentFilter;
      data = data.filter(item =>
        item.act === f ||
        item.bailable === f ||
        item.cognizable === f
      );
    }
    if (this.currentSearch) {
      const q = this.currentSearch.toLowerCase();
      data = data.filter(item =>
        item.crime.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.keywords.some(k => k.toLowerCase().includes(q))
      );
    }
    return data;
  },

  // Quick chips
  initQuickChips() {
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const query = chip.dataset.query;
        document.getElementById('searchInput').value = query;
        document.getElementById('searchClear').style.display = 'flex';
        this.performSearch(query);
      });
    });
  },

  // Results rendering
  renderResults(data) {
    const grid = document.getElementById('resultsGrid');
    const noResults = document.getElementById('noResults');
    const title = document.getElementById('resultsTitle');
    const subtitle = document.getElementById('resultsSubtitle');

    if (!data.length) {
      grid.innerHTML = '';
      noResults.style.display = 'flex';
      return;
    }

    noResults.style.display = 'none';
    if (!this.currentSearch) {
      title.textContent = 'All Legal Sections';
      subtitle.textContent = `${data.length} sections in database`;
    }

    grid.innerHTML = data.map((item, i) => {
      const isFav = this.isFavorite(item.id);
      const delay = i * 50;
      return `
        <div class="law-card" data-id="${item.id}" style="animation-delay:${delay}ms">
          <div class="law-card-header">
            <span class="law-badge ${item.act.toLowerCase()}">${item.act}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}" aria-label="Toggle favorite">
              <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
            </button>
          </div>
          <div class="law-card-body">
            <h3 class="law-section">Section ${item.section}</h3>
            <h4 class="law-crime">${item.crime}</h4>
            <p class="law-desc">${item.description.substring(0, 120)}...</p>
            <div class="law-tags">
              <span class="law-tag ${item.bailable === 'Bailable' ? 'bailable' : 'non-bailable'}">
                <i class="fas fa-gavel"></i> ${item.bailable}
              </span>
              <span class="law-tag ${item.cognizable === 'Cognizable' ? 'cognizable' : 'non-cognizable'}">
                <i class="fas fa-eye"></i> ${item.cognizable}
              </span>
            </div>
          </div>
          <div class="law-card-footer">
            <span class="law-punishment"><i class="fas fa-lock"></i> ${item.maxPunishment}</span>
            <button class="view-btn" data-id="${item.id}">View Details <i class="fas fa-arrow-right"></i></button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.law-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-btn')) return;
        const id = card.dataset.id;
        this.showDetail(id);
      });
    });

    grid.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFavorite(btn.dataset.id);
        const isFav = this.isFavorite(btn.dataset.id);
        btn.classList.toggle('active', isFav);
        btn.innerHTML = `<i class="${isFav ? 'fas' : 'far'} fa-heart"></i>`;
      });
    });

    grid.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showDetail(btn.dataset.id);
      });
    });
  },

  // Detail view
  showDetail(id) {
    const item = this.data.find(d => d.id === id);
    if (!item) return;
    this.currentDetail = item;
    this.addToRecent(item.crime);

    const section = document.getElementById('detailSection');
    const card = document.getElementById('detailCard');
    const isFav = this.isFavorite(item.id);

    card.innerHTML = `
      <div class="detail-header">
        <div class="detail-badges">
          <span class="detail-badge ${item.act.toLowerCase()}">${item.act}</span>
          <span class="detail-badge">Section ${item.section}</span>
        </div>
        <h2 class="detail-crime">${item.crime}</h2>
        <p class="detail-desc">${item.description}</p>
      </div>
      <div class="detail-grid">
        <div class="detail-item">
          <span class="detail-label"><i class="fas fa-gavel"></i> Punishment</span>
          <span class="detail-value">${item.punishment}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label"><i class="fas fa-lock"></i> Maximum Punishment</span>
          <span class="detail-value highlight">${item.maxPunishment}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label"><i class="fas fa-handcuffs"></i> Bailable Status</span>
          <span class="detail-value ${item.bailable === 'Bailable' ? 'success' : 'danger'}">${item.bailable}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label"><i class="fas fa-eye"></i> Cognizable Status</span>
          <span class="detail-value ${item.cognizable === 'Cognizable' ? 'success' : 'warning'}">${item.cognizable}</span>
        </div>
      </div>
      <div class="detail-related">
        <h4><i class="fas fa-link"></i> Related Sections</h4>
        <div class="related-chips">
          ${item.related.map(rid => {
            const r = this.data.find(d => d.id === rid);
            return r ? `<button class="related-chip" data-id="${r.id}">${r.act} ${r.section} - ${r.crime}</button>` : '';
          }).join('')}
        </div>
      </div>
      <div class="detail-meta">
        <span><i class="fas fa-calendar"></i> Last Updated: ${item.updated}</span>
      </div>
      <div class="detail-actions">
        <button class="action-btn copy" id="copyDetailBtn"><i class="fas fa-copy"></i> Copy Details</button>
        <button class="action-btn share" id="shareDetailBtn"><i class="fas fa-share-nodes"></i> Share</button>
        <button class="action-btn fav ${isFav ? 'active' : ''}" id="favDetailBtn"><i class="${isFav ? 'fas' : 'far'} fa-heart"></i> ${isFav ? 'Saved' : 'Save'}</button>
        <button class="action-btn pdf" id="pdfDetailBtn"><i class="fas fa-file-pdf"></i> Download PDF</button>
      </div>
    `;

    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth' });

    // Related chips
    card.querySelectorAll('.related-chip').forEach(chip => {
      chip.addEventListener('click', () => this.showDetail(chip.dataset.id));
    });

    // Actions
    document.getElementById('copyDetailBtn').addEventListener('click', () => this.copyDetail(item));
    document.getElementById('shareDetailBtn').addEventListener('click', () => this.openShareModal(item));
    document.getElementById('favDetailBtn').addEventListener('click', (e) => {
      this.toggleFavorite(item.id);
      const nowFav = this.isFavorite(item.id);
      e.currentTarget.classList.toggle('active', nowFav);
      e.currentTarget.innerHTML = `<i class="${nowFav ? 'fas' : 'far'} fa-heart"></i> ${nowFav ? 'Saved' : 'Save'}`;
    });
    document.getElementById('pdfDetailBtn').addEventListener('click', () => this.downloadPDF(item));

    // Show nearby sections
    document.getElementById('lawyersSection').style.display = 'block';
    document.getElementById('courtsSection').style.display = 'block';
    this.fetchNearbyLawyers();
    this.fetchNearbyCourts();
  },

  copyDetail(item) {
    const text = `
${item.act} Section ${item.section} - ${item.crime}

Description: ${item.description}

Punishment: ${item.punishment}
Maximum Punishment: ${item.maxPunishment}
Bailable: ${item.bailable}
Cognizable: ${item.cognizable}

Source: LegalAssist India
    `.trim();
    navigator.clipboard.writeText(text).then(() => this.showToast('Details copied to clipboard!', 'success'));
  },

  openShareModal(item) {
    const modal = document.getElementById('shareModal');
    modal.style.display = 'flex';
    const text = `${item.act} Section ${item.section} - ${item.crime}`;
    const url = window.location.href;

    document.getElementById('shareWhatsapp').onclick = () => {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    };
    document.getElementById('shareTwitter').onclick = () => {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    };
    document.getElementById('shareCopy').onclick = () => {
      navigator.clipboard.writeText(url).then(() => {
        this.showToast('Link copied!', 'success');
        modal.style.display = 'none';
      });
    };
  },

  initShareModal() {
    document.getElementById('closeShareModal').addEventListener('click', () => {
      document.getElementById('shareModal').style.display = 'none';
    });
    document.getElementById('shareModal').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) e.currentTarget.style.display = 'none';
    });
  },

  initBackButton() {
    document.getElementById('backBtn').addEventListener('click', () => {
      document.getElementById('detailSection').style.display = 'none';
      document.getElementById('lawyersSection').style.display = 'none';
      document.getElementById('courtsSection').style.display = 'none';
      document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    });
  },

  // Favorites
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem('la-favorites') || '[]');
    } catch { return []; }
  },

  isFavorite(id) {
    return this.getFavorites().includes(id);
  },

  toggleFavorite(id) {
    let favs = this.getFavorites();
    if (favs.includes(id)) {
      favs = favs.filter(f => f !== id);
      this.showToast('Removed from favorites', 'info');
    } else {
      favs.push(id);
      this.showToast('Added to favorites', 'success');
    }
    localStorage.setItem('la-favorites', JSON.stringify(favs));
    this.updateFavoritesUI();
  },

  updateFavoritesUI() {
    const grid = document.getElementById('favoritesGrid');
    const noFav = document.getElementById('noFavorites');
    const favs = this.getFavorites();
    const items = this.data.filter(d => favs.includes(d.id));

    if (!items.length) {
      if (grid) grid.innerHTML = '';
      if (noFav) noFav.style.display = 'flex';
      return;
    }
    if (noFav) noFav.style.display = 'none';

    grid.innerHTML = items.map(item => `
      <div class="law-card" data-id="${item.id}">
        <div class="law-card-header">
          <span class="law-badge ${item.act.toLowerCase()}">${item.act}</span>
          <button class="fav-btn active" data-id="${item.id}"><i class="fas fa-heart"></i></button>
        </div>
        <div class="law-card-body">
          <h3 class="law-section">Section ${item.section}</h3>
          <h4 class="law-crime">${item.crime}</h4>
          <div class="law-tags">
            <span class="law-tag ${item.bailable === 'Bailable' ? 'bailable' : 'non-bailable'}">${item.bailable}</span>
            <span class="law-tag ${item.cognizable === 'Cognizable' ? 'cognizable' : 'non-cognizable'}">${item.cognizable}</span>
          </div>
        </div>
        <div class="law-card-footer">
          <button class="view-btn" data-id="${item.id}">View Details <i class="fas fa-arrow-right"></i></button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.law-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-btn')) return;
        this.showDetail(card.dataset.id);
      });
    });
    grid.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFavorite(btn.dataset.id);
        this.updateFavoritesUI();
      });
    });
    grid.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showDetail(btn.dataset.id);
      });
    });
  },

  showFavorites(e) {
    if (e) e.preventDefault();
    this.hideAllSections();
    document.getElementById('favoritesSection').style.display = 'block';
    document.getElementById('favoritesSection').scrollIntoView({ behavior: 'smooth' });
    this.updateFavoritesUI();
  },

  // Recent searches
  getRecent() {
    try {
      return JSON.parse(localStorage.getItem('la-recent') || '[]');
    } catch { return []; }
  },

  addToRecent(query) {
    let recent = this.getRecent();
    const term = typeof query === 'string' ? query : query(this.data);
    recent = recent.filter(r => r !== term);
    recent.unshift(term);
    if (recent.length > 10) recent = recent.slice(0, 10);
    localStorage.setItem('la-recent', JSON.stringify(recent));
    this.updateRecentUI();
  },

  updateRecentUI() {
    const list = document.getElementById('recentList');
    const noRecent = document.getElementById('noRecent');
    const recent = this.getRecent();

    if (!recent.length) {
      if (list) list.innerHTML = '';
      if (noRecent) noRecent.style.display = 'flex';
      return;
    }
    if (noRecent) noRecent.style.display = 'none';

    list.innerHTML = recent.map((term, i) => `
      <div class="recent-item" data-term="${term}" style="animation-delay:${i * 50}ms">
        <div class="recent-left">
          <i class="fas fa-clock"></i>
          <span>${term}</span>
        </div>
        <div class="recent-actions">
          <button class="recent-search" data-term="${term}" aria-label="Search again"><i class="fas fa-search"></i></button>
          <button class="recent-delete" data-term="${term}" aria-label="Remove"><i class="fas fa-times"></i></button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.recent-item').forEach(item => {
      item.addEventListener('click', () => {
        document.getElementById('searchInput').value = item.dataset.term;
        this.performSearch(item.dataset.term);
      });
    });
    list.querySelectorAll('.recent-search').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('searchInput').value = btn.dataset.term;
        this.performSearch(btn.dataset.term);
      });
    });
    list.querySelectorAll('.recent-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        let recent = this.getRecent().filter(r => r !== btn.dataset.term);
        localStorage.setItem('la-recent', JSON.stringify(recent));
        this.updateRecentUI();
      });
    });
  },

  showRecent(e) {
    if (e) e.preventDefault();
    this.hideAllSections();
    document.getElementById('recentSection').style.display = 'block';
    document.getElementById('recentSection').scrollIntoView({ behavior: 'smooth' });
    this.updateRecentUI();
  },

  // Emergency
  renderEmergency() {
    const contacts = [
      { name: 'Police Control Room', number: '100', icon: 'fa-shield-halved', color: 'danger' },
      { name: 'National Emergency Number', number: '112', icon: 'fa-phone-volume', color: 'danger' },
      { name: 'Women Helpline', number: '1091', icon: 'fa-person-dress', color: 'pink' },
      { name: 'Child Helpline', number: '1098', icon: 'fa-child', color: 'warning' },
      { name: 'Senior Citizen Helpline', number: '14567', icon: 'fa-person-cane', color: 'info' },
      { name: 'Legal Aid (NALSA)', number: '15100', icon: 'fa-scale-balanced', color: 'success' },
      { name: 'Cyber Crime Helpline', number: '1930', icon: 'fa-laptop-code', color: 'primary' },
      { name: 'Anti-Corruption Helpline', number: '1064', icon: 'fa-hand-holding-dollar', color: 'secondary' },
    ];

    const grid = document.getElementById('emergencyGrid');
    grid.innerHTML = contacts.map(c => `
      <div class="emergency-card">
        <div class="emergency-icon ${c.color}"><i class="fas ${c.icon}"></i></div>
        <h4 class="emergency-name">${c.name}</h4>
        <a href="tel:${c.number}" class="emergency-number">${c.number}</a>
        <div class="emergency-actions">
          <a href="tel:${c.number}" class="emergency-btn call"><i class="fas fa-phone"></i> Call</a>
        </div>
      </div>
    `).join('');
  },

  showEmergency(e) {
    if (e) e.preventDefault();
    this.hideAllSections();
    document.getElementById('emergencySection').style.display = 'block';
    document.getElementById('emergencySection').scrollIntoView({ behavior: 'smooth' });
  },

  // Location / Nearby
  showNearby(e) {
    if (e) e.preventDefault();
    this.hideAllSections();
    document.getElementById('lawyersSection').style.display = 'block';
    document.getElementById('courtsSection').style.display = 'block';
    this.fetchNearbyLawyers();
    this.fetchNearbyCourts();
    document.getElementById('lawyersSection').scrollIntoView({ behavior: 'smooth' });
  },

  fetchNearbyLawyers() {
    const grid = document.getElementById('lawyersGrid');
    const prompt = document.getElementById('locationPrompt');

    if (!navigator.geolocation) {
      grid.innerHTML = '<p class="location-error">Geolocation is not supported by your browser.</p>';
      return;
    }

    prompt.style.display = 'flex';
    grid.innerHTML = this.renderSkeletons(3, 'lawyer');

    document.getElementById('enableLocationBtn').onclick = () => {
      prompt.style.display = 'none';
      grid.innerHTML = this.renderSkeletons(3, 'lawyer');

      navigator.geolocation.getCurrentPosition(
        (pos) => this.loadNearbyPlaces(pos.coords.latitude, pos.coords.longitude),
        (err) => {
          grid.innerHTML = `<p class="location-error">Location access denied. Showing default results.</p>`;
          this.loadNearbyPlaces(28.6139, 77.2090); // Delhi fallback
        },
        { timeout: 10000 }
      );
    };
  },

  fetchNearbyCourts() {
    const grid = document.getElementById('courtsGrid');
    grid.innerHTML = this.renderSkeletons(3, 'court');
  },

  // Multiple public Overpass mirrors — the primary instance is frequently
  // overloaded/slow, so we race through fallbacks with a hard timeout.
  OVERPASS_MIRRORS: [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter',
    'https://overpass.openstreetmap.ru/api/interpreter',
  ],

  async fetchOverpass(query, timeoutMs = 12000) {
    let lastErr = null;
    for (const url of this.OVERPASS_MIRRORS) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(url, {
          method: 'POST',
          body: 'data=' + encodeURIComponent(query),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) { lastErr = new Error('HTTP ' + res.status); continue; }
        const data = await res.json();
        return data.elements || [];
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
        continue; // try next mirror
      }
    }
    throw lastErr || new Error('All Overpass mirrors failed');
  },

  // Normalize node/way/relation results to a flat {lat, lon}
  getElCoords(el) {
    if (typeof el.lat === 'number' && typeof el.lon === 'number') return { lat: el.lat, lon: el.lon };
    if (el.center) return { lat: el.center.lat, lon: el.center.lon };
    return null;
  },

  async loadNearbyPlaces(lat, lon) {
    const lawyersGrid = document.getElementById('lawyersGrid');
    const courtsGrid = document.getElementById('courtsGrid');

    // nwr = node/way/relation, since many courts & offices are mapped as
    // building outlines (ways) rather than single points.
    const lawyerQuery = `[out:json][timeout:25];nwr(around:8000,${lat},${lon})["office"="lawyer"];out center 20;`;
    const courtQuery = `[out:json][timeout:25];nwr(around:15000,${lat},${lon})["amenity"="courthouse"];out center 20;`;

    lawyersGrid.innerHTML = this.renderSkeletons(3, 'lawyer');
    courtsGrid.innerHTML = this.renderSkeletons(3, 'court');

    const [lawyerResult, courtResult] = await Promise.allSettled([
      this.fetchOverpass(lawyerQuery),
      this.fetchOverpass(courtQuery),
    ]);

    if (lawyerResult.status === 'fulfilled') {
      this.renderLawyers(lawyerResult.value.slice(0, 6), lat, lon);
    } else {
      lawyersGrid.innerHTML = `
        <p class="location-error">Unable to reach the map data service right now.</p>
        <button class="btn-primary" id="retryLawyersBtn"><i class="fas fa-rotate-right"></i> Retry</button>
      `;
      document.getElementById('retryLawyersBtn').onclick = () => this.loadNearbyPlaces(lat, lon);
    }

    if (courtResult.status === 'fulfilled') {
      this.renderCourts(courtResult.value.slice(0, 6), lat, lon);
    } else {
      courtsGrid.innerHTML = `
        <p class="location-error">Unable to reach the map data service right now.</p>
        <button class="btn-primary" id="retryCourtsBtn"><i class="fas fa-rotate-right"></i> Retry</button>
      `;
      document.getElementById('retryCourtsBtn').onclick = () => this.loadNearbyPlaces(lat, lon);
    }
  },

  renderLawyers(elements, userLat, userLon) {
    const grid = document.getElementById('lawyersGrid');
    const valid = elements.map(el => ({ el, coords: this.getElCoords(el) })).filter(x => x.coords);
    if (!valid.length) {
      grid.innerHTML = '<p class="location-error">No lawyers found nearby. Try a different location.</p>';
      return;
    }

    grid.innerHTML = valid.map(({ el, coords }, i) => {
      const name = el.tags.name || `Lawyer Office ${i + 1}`;
      const phone = el.tags.phone || el.tags['contact:phone'] || '';
      const address = [el.tags['addr:street'], el.tags['addr:city']].filter(Boolean).join(', ') || 'Address not available';
      const dist = this.haversine(userLat, userLon, coords.lat, coords.lon).toFixed(1);
      const rating = (3.5 + Math.random() * 1.5).toFixed(1);
      const exp = Math.floor(Math.random() * 20) + 5;

      return `
        <div class="lawyer-card" style="animation-delay:${i * 100}ms">
          <div class="lawyer-header">
            <div class="lawyer-avatar"><i class="fas fa-user-tie"></i></div>
            <div class="lawyer-info">
              <h4>${name}</h4>
              <div class="lawyer-rating"><i class="fas fa-star"></i> ${rating}</div>
            </div>
          </div>
          <div class="lawyer-body">
            <div class="lawyer-meta">
              <span><i class="fas fa-briefcase"></i> ${exp}+ Years</span>
              <span><i class="fas fa-location-dot"></i> ${dist} km</span>
            </div>
            <p class="lawyer-address"><i class="fas fa-map-pin"></i> ${address}</p>
          </div>
          <div class="lawyer-footer">
            <a href="https://www.google.com/maps?q=${coords.lat},${coords.lon}" target="_blank" class="lawyer-btn map"><i class="fas fa-map"></i> Maps</a>
            ${phone ? `<a href="tel:${phone}" class="lawyer-btn call"><i class="fas fa-phone"></i> Call</a>` : ''}
          </div>
        </div>
      `;
    }).join('');
  },

  renderCourts(elements, userLat, userLon) {
    const grid = document.getElementById('courtsGrid');
    const valid = elements.map(el => ({ el, coords: this.getElCoords(el) })).filter(x => x.coords);
    if (!valid.length) {
      grid.innerHTML = '<p class="location-error">No courts found nearby.</p>';
      return;
    }

    grid.innerHTML = valid.map(({ el, coords }, i) => {
      const name = el.tags.name || `Court Complex ${i + 1}`;
      const address = [el.tags['addr:street'], el.tags['addr:city']].filter(Boolean).join(', ') || 'Address not available';
      const dist = this.haversine(userLat, userLon, coords.lat, coords.lon).toFixed(1);

      return `
        <div class="court-card" style="animation-delay:${i * 100}ms">
          <div class="court-icon"><i class="fas fa-landmark"></i></div>
          <h4>${name}</h4>
          <p class="court-address"><i class="fas fa-map-pin"></i> ${address}</p>
          <div class="court-meta">
            <span><i class="fas fa-location-dot"></i> ${dist} km away</span>
          </div>
          <div class="court-actions">
            <a href="https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lon}" target="_blank" class="court-btn nav"><i class="fas fa-diamond-turn-right"></i> Navigate</a>
            <a href="https://www.google.com/maps?q=${coords.lat},${coords.lon}" target="_blank" class="court-btn map"><i class="fas fa-map"></i> View Map</a>
          </div>
        </div>
      `;
    }).join('');
  },

  haversine(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },

  renderSkeletons(count, type) {
    let html = '';
    for (let i = 0; i < count; i++) {
      if (type === 'lawyer') {
        html += `
          <div class="skeleton-card">
            <div class="skeleton-header">
              <div class="skeleton-avatar"></div>
              <div class="skeleton-lines">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line tiny"></div>
              </div>
            </div>
            <div class="skeleton-body">
              <div class="skeleton-line"></div>
              <div class="skeleton-line"></div>
            </div>
          </div>
        `;
      } else {
        html += `
          <div class="skeleton-card">
            <div class="skeleton-icon"></div>
            <div class="skeleton-lines">
              <div class="skeleton-line"></div>
              <div class="skeleton-line short"></div>
            </div>
          </div>
        `;
      }
    }
    return html;
  },

  // PDF Download
  downloadPDF(item) {
    const content = `
      <html>
      <head>
        <title>${item.act} Section ${item.section}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
          h1 { color: #0f231c; border-bottom: 3px solid #e08e0b; padding-bottom: 10px; }
          .meta { color: #666; margin-bottom: 20px; }
          .label { font-weight: bold; color: #333; }
          .value { margin-bottom: 15px; }
          .badge { display: inline-block; padding: 4px 12px; border-radius: 4px; background: #f0f0f0; margin-right: 8px; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999; text-align: center; }
        </style>
      </head>
      <body>
        <h1>${item.act} Section ${item.section}</h1>
        <div class="meta">${item.crime}</div>
        <div class="value"><span class="label">Description:</span> ${item.description}</div>
        <div class="value"><span class="label">Punishment:</span> ${item.punishment}</div>
        <div class="value"><span class="label">Maximum Punishment:</span> ${item.maxPunishment}</div>
        <div class="value">
          <span class="badge">${item.bailable}</span>
          <span class="badge">${item.cognizable}</span>
        </div>
        <div class="footer">Generated by LegalAssist India | legalassist.in</div>
      </body>
      </html>
    `;
    const win = window.open('', '_blank');
    win.document.write(content);
    win.document.close();
    win.print();
  },

  // Navigation helpers
  hideAllSections() {
    ['resultsSection', 'detailSection', 'lawyersSection', 'courtsSection', 'favoritesSection', 'recentSection', 'emergencySection'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  },

  goHome(e) {
    if (e) e.preventDefault();
    this.hideAllSections();
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('emergencySection').style.display = 'block';
    document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
    this.renderResults(this.getFilteredData());
  },

  clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClear').style.display = 'none';
    this.currentSearch = '';
    this.renderResults(this.getFilteredData());
  },

  // Toast
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-circle-xmark' : 'fa-info-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  // Particles
  initParticles() {
    const container = document.getElementById('particles-bg');
    if (!container) return;
    const count = window.innerWidth < 768 ? 15 : 30;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 20 + 's';
      p.style.animationDuration = (15 + Math.random() * 20) + 's';
      p.style.width = (2 + Math.random() * 4) + 'px';
      p.style.height = p.style.width;
      container.appendChild(p);
    }
  },

  // Scroll animations
  initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.law-card, .emergency-card, .detail-item, .stat-item').forEach(el => {
      el.classList.add('scroll-animate');
      observer.observe(el);
    });
  },

  // Animated counters
  initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.count);
          this.animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  },

  animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },
};

window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());



// === Telangana district selector override ===
app.selectedLocation = null;

app.renderLocationPrompt = function() {
  const prompt = document.getElementById('locationPrompt');
  if (!prompt) return;
  const options = TELANGANA_DISTRICTS
    .map(d => `<option value="${d.name}">${d.name}</option>`).join('');
  prompt.innerHTML = `
    <div class="location-icon"><i class="fas fa-location-dot"></i></div>
    <h3>Select Your Location</h3>
    <p>Pick a Telangana district to find nearby lawyers and courts, or use your current location.</p>
    <div class="district-picker">
      <label for="districtSelect" class="district-label">
        <i class="fas fa-map-location-dot"></i> Telangana District
      </label>
      <div class="district-row">
        <select id="districtSelect" class="district-select">
          <option value="">-- Select a district --</option>
          ${options}
        </select>
        <button class="btn-primary" id="districtGoBtn">
          <i class="fas fa-magnifying-glass-location"></i> Search
        </button>
      </div>
      <div class="district-or"><span>or</span></div>
      <button class="btn-secondary" id="enableLocationBtn">
        <i class="fas fa-location-arrow"></i> Use Current Location
      </button>
    </div>
  `;

  document.getElementById('districtGoBtn').onclick = () => {
    const sel = document.getElementById('districtSelect');
    const name = sel.value;
    if (!name) { app.showToast('Please select a district', 'error'); return; }
    const d = TELANGANA_DISTRICTS.find(x => x.name === name);
    app.selectedLocation = { label: d.name + ', Telangana', lat: d.lat, lon: d.lon };
    prompt.style.display = 'none';
    app.loadNearbyPlaces(d.lat, d.lon);
    app.showToast('Showing results near ' + d.name, 'success');
  };

  document.getElementById('enableLocationBtn').onclick = () => {
    if (!navigator.geolocation) {
      app.showToast('Geolocation not supported', 'error'); return;
    }
    prompt.style.display = 'none';
    document.getElementById('lawyersGrid').innerHTML = app.renderSkeletons(3, 'lawyer');
    document.getElementById('courtsGrid').innerHTML = app.renderSkeletons(3, 'court');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        app.selectedLocation = { label: 'Current location', lat: pos.coords.latitude, lon: pos.coords.longitude };
        app.loadNearbyPlaces(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        app.showToast('Location denied — showing Hyderabad results', 'info');
        const d = TELANGANA_DISTRICTS.find(x => x.name === 'Hyderabad');
        app.selectedLocation = { label: d.name + ', Telangana', lat: d.lat, lon: d.lon };
        app.loadNearbyPlaces(d.lat, d.lon);
      },
      { timeout: 10000 }
    );
  };
};

app.fetchNearbyLawyers = function() {
  const prompt = document.getElementById('locationPrompt');
  if (prompt) prompt.style.display = 'flex';
  app.renderLocationPrompt();
  if (app.selectedLocation) {
    prompt.style.display = 'none';
    app.loadNearbyPlaces(app.selectedLocation.lat, app.selectedLocation.lon);
  }
};

app.fetchNearbyCourts = function() {
  // courts are loaded together with lawyers via loadNearbyPlaces
};
