import { useForm } from "@mantine/form";
import {
  Button,
  Checkbox,
  Group,
  Text,
  Title,
  Container,
  Anchor,
  Box,
  SegmentedControl,
  Image,
  Modal,
  ScrollArea,
} from "@mantine/core";
import Logo from "../../assets/prescientLogo.png";
import google from "../../assets/googleIcon.png";
import { CustomTextInput } from "../../components/CustomInputField";
import { API_URL } from "../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../components/CustomToast";
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { api } from "../../config/api";
import {
  AIQuizzesIcon,
  CreateQuizIcon,
  FastEasyIcon,
  FreeCoursesIcon,
} from "../../utils/SvgIcons";
import { Background } from "../../utils/RegisterBackground";
import { IconArrowRight, IconBuilding, IconUser } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import { useNavigate, useParams } from "react-router-dom";

const OrganizationRegistration = () => {
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const steps = ["Details", "Company"];

  const form = useForm({
    initialValues: {
      signatoryName: "",
      signatoryEmail: "",
      phoneNumber: "",
      name: "",
      website: "",
      terms: false,
    },
    validate: {
      signatoryName: (value) => {
        if (!value || value.trim() === "") {
          return "Name is required.";
        }
        if (!/^[A-Za-z\s]+$/.test(value)) {
          return "Invalid name. Only alphabets are allowed.";
        }
        return null;
      },
      signatoryEmail: (value) => {
        if (!value) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Invalid email address";
        return null;
      },
      phoneNumber: (value) =>
        !/^\d+$/.test(value) ? "Phone number is required." : null,
      name: (value) => (!value ? "Organization name is required" : null),
      website: (value) => (!value ? "Website url is required" : null),
      terms: (value) => (!value ? "You must agree to the terms" : null),
    },
  });

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const nextStep = () => {
    if (currentStep === 0) {
      const firstStepErrors =
        form.validateField("signatoryName").hasError ||
        form.validateField("signatoryEmail").hasError ||
        form.validateField("phoneNumber").hasError;
      if (firstStepErrors) return;
    }
    setCurrentStep((current) => current + 1);
  };

  const handleSubmit = async (values) => {
    const isValid = form.validate();
    if (isValid.hasErrors) return;

    try {
      setIsLoading(true);
      const data = {
        signatoryName: values.signatoryName,
        signatoryEmail: values.signatoryEmail,
        phoneNumber: values.phoneNumber,
        name: values.name,
        website: values.website,
        hasAcceptedTerms: values.terms,
        recaptchaValue,
        userType: "organization",
        role: "organization-admin",
      };
      const response = await api.post(
        `${API_URL}/organization/register-organization`,
        data
      );
      showSuccessNotification(response.data.message);
    } catch (error) {
      showErrorNotification(
        error?.response?.data?.message || "Failed to register"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mt-12">
        {currentStep === 0 && (
          <div className="space-y-4">
            <CustomTextInput
              label="Signatory Name"
              placeholder="Your name"
              {...form.getInputProps("signatoryName")}
              styles={{
                label: { color: "white" },
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  borderColor: "#4b4b4b",
                  "&:focus": { borderColor: "#427A8A", outline: "none" },
                },
                error: { color: "#ff4d4d" },
              }}
            />
            <CustomTextInput
              label="Email"
              placeholder="email@example.com"
              {...form.getInputProps("signatoryEmail")}
              styles={{
                label: { color: "white" },
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  borderColor: "#4b4b4b",
                  "&:focus": { borderColor: "#427A8A", outline: "none" },
                },
                error: { color: "#ff4d4d" },
              }}
            />
            <CustomTextInput
              label="Phone Number"
              placeholder="Organization Phone Number"
              {...form.getInputProps("phoneNumber")}
              onChange={(event) => {
                const sanitizedValue = event.target.value.replace(
                  /[^0-9]/g,
                  ""
                );
                form.setFieldValue("phoneNumber", sanitizedValue);
              }}
              onKeyPress={(event) => {
                if (!/[0-9]/.test(event.key)) {
                  event.preventDefault();
                }
              }}
              onBlur={(event) => {
                const sanitizedValue = event.target.value.replace(
                  /[^0-9]/g,
                  ""
                );
                form.setFieldValue("phoneNumber", sanitizedValue);
              }}
              styles={{
                label: { color: "white" },
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  borderColor: "#4b4b4b",
                  "&:focus": { borderColor: "#427A8A", outline: "none" },
                },
                error: { color: "#ff4d4d" },
              }}
            />
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <CustomTextInput
              label="Organization Name"
              placeholder="Company name"
              {...form.getInputProps("name")}
              styles={{
                label: { color: "white" },
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  borderColor: "#4b4b4b",
                  "&:focus": { borderColor: "#427A8A", outline: "none" },
                },
                error: { color: "#ff4d4d" },
              }}
            />
            <CustomTextInput
              label="Company Website"
              placeholder="website url"
              {...form.getInputProps("website")}
              styles={{
                label: { color: "white" },
                input: {
                  backgroundColor: "#3a3a3a",
                  color: "white",
                  borderColor: "#4b4b4b",
                  "&:focus": { borderColor: "#427A8A", outline: "none" },
                },
                error: { color: "#ff4d4d" },
              }}
            />

            <div className="space-y-4">
              <div className="flex flex-row justify-start my-4">
                <ReCAPTCHA
                  sitekey={import.meta.env.VITE_SITE_KEY}
                  onChange={handleRecaptchaChange}
                />
              </div>

              <Group
                position="apart"
                className="mb-4 flex flex-col justify-start items-start"
              >
                <div className="flex space-x-2">
                  <Checkbox
                    checked={form.values.terms}
                    onChange={(e) =>
                      form.setFieldValue("terms", e.currentTarget.checked)
                    }
                    color="gray"
                    styles={{
                      input: {
                        backgroundColor: "#3a3a3a",
                        borderColor: "#4b4b4b",
                      },
                    }}
                  />

                  <span className="text-gray-300 text-[13px] mt-1">
                    I agree to all the {"   "}
                    <a href="#" className="!text-[var(--primaryBlue)]">
                      Terms
                    </a>
                    {"    "}
                    and{" "}
                    <a href="#" className="!text-[var(--primaryBlue)]">
                      Privacy policy
                    </a>
                  </span>
                </div>

                {form.errors.terms && (
                  <div className="text-red-500 text-sm">
                    {form.errors.terms}
                  </div>
                )}
              </Group>
            </div>
          </div>
        )}

        <Group position="apart" className="mt-8">
          {currentStep > 0 && (
            <Button
              variant="default"
              onClick={() => setCurrentStep((current) => current - 1)}
              size="md"
              className="bg-[var(--bgGrey)] text-white rounded-xl w-1/3"
            >
              Back
            </Button>
          )}

          {currentStep < steps.length - 1 ? (
            <Button
              onClick={nextStep}
              size="md"
              left={<IconArrowRight className="text-white" />}
              className="!bg-[var(--primaryBlue)] text-white rounded-xl w-full"
            >
              <Box className="w-full flex justify-center items-center">
                Next
                <IconArrowRight className="text-white" />
              </Box>
            </Button>
          ) : (
            <Button
              onClick={() => handleSubmit(form.values)}
              loading={isLoading}
              size="md"
              className="!bg-[var(--primaryBlue)] text-white rounded-xl ml-auto w-3/5"
              loaderProps={{ type: "dots", color: "white" }}
            >
              Create Account
            </Button>
          )}
        </Group>
      </div>
    </div>
  );
};

const privacyPolicyContent = `
  - Privacy Policy 

Privacy Policy

 Get a Quote | Learn More 

*Effective as of March 1, 2025*

At wAI, we respect your privacy and are committed to protecting it through our compliance with this policy. This Privacy Notice describes the principles and practices that apply to the use of personal information (defined below) that wAI Management LLC and its subsidiaries and affiliates, including wAI LLC and wAI, ("wAI," "we," "us") collects from users of the website, www.PrescientSecurity.com and any sites we have now or in the future that reference this Privacy Notice (collectively, the "Application").

Please read this Privacy Notice carefully to understand our policies and practices regarding your information and how we will treat it. If you do not agree with our policies and practices, your choice is not to use our website. Users (as defined below), by using the Application and selecting a location, consent to our processing of your information as set forth in this Privacy Notice.

 Your California Privacy Rights 

Under California Civil Code Section 1798.83, California residents have the right to request in writing that we provide (a) a list of the categories of personal information, such as name, email and mailing address, and the type of services provided to the customer, that we have disclosed to third parties (including affiliates that are separate legal entities) during the immediately preceding calendar year, for the third parties direct marketing purpose and (b) the names and addresses of all such third parties.

To request the above information, please contact us as indicated in the "How to Contact Us" section of this Privacy Notice, with a reference to California Shine the Light Law.

We will respond to such requests within 30 days following receipt of the letter or email sent to the address provided in the "How to Contact Us" Section. If we receive your request at a different email or mailing address, we will respond with a reasonable period, but not to exceed 150 days from the date received. Please note that we are only required to respond to each individual once per calendar year.

 Other States' Privacy Rights 

Colorado, Connecticut, Delaware, Florida, Indiana, Iowa, Montana, Oregon, Tennessee, Texas, Utah, and Virginia provide (now or in the future) their state residents with rights to:

- Confirm whether we process their personal information.
- Access and delete certain personal information.
- Correct inaccuracies in their personal information, taking into account the information's nature processing purpose (excluding Iowa and Utah).
- Data portability.
- Opt-out of personal data processing for:
  - targeted advertising (excluding Iowa);
  - sales; or
  - profiling in furtherance of decisions that produce legal or similarly significant effects (excluding Iowa and Utah).
- Either limit (opt-out of) or require consent to process sensitive personal data.

The exact scope of these rights may vary by state. To exercise any of these rights please contact us as indicated in the "How to Contact Us" section of this Privacy Notice.

Nevada provides its residents with a limited right to opt-out of certain personal information sales. Residents who wish to exercise this sale opt-out rights may submit a request to this designated address: Privacy@prescientsecurity.com. However, please know we do not currently sell data triggering that statute's opt-out requirements.

Please refer to our State Policy Addendum here.

 Definitions and Background 

For ease of use of this document, certain terms have been associated with the specific meaning provided below.

"Device" means a smartphone, tablet, and any other similar mobile or connected equipment that is used for online activities.

"Personal Information" means information that identifies an individual or that, when combined with other information available to the data holder, may allow identifying an individual with reasonable certainty. "Personal information" includes any information that is collected from the Application or from any communication between us and an individual, such as contact information that a visitor might provide when asking for information about the Application. It also includes an individual's name, address, or contact information.

"Registered User" means a User of the Application that has provided a delivery location.

"User" is an individual who uses the Application. A User can be a visitor of the Application (who merely explores the Application), or a Registered User.

 Scope 

This Privacy Notice applies to information that we collect or receive from Users and Registered Users of the Application.

 Consent 

Users, by using the Application and providing a delivery location, consent to our processing of your information as set forth in this Privacy Notice.

Your continued use of the Application or continued interaction with us after we have notified you of a material change in our Privacy Notice in accordance with the Updates will be deemed an acceptance of these new terms.

 Our Policy Towards Children and Minors 

wAI does not intend that any portion of the Application will be accessed or used by children under the age of 16, and such use is prohibited. The Application is designed and intended for Registered Users at least 16 years of age. By using the Application, you represent that you are at least 16 years old. If you are 16 or older but under the age of majority (which is 18 years old in most states), then your parent or guardian may be liable for some or all of your activities on the Application. Because of this, and because it is prudent for your parent or guardian to be aware of your activities, including the websites that you visit, you should make your parent or guardian aware that you are using the Application.

 wAI's Privacy Practices for Users 16 Or Older 

The Information We Collect

Users may provide us with certain Personal Information when you use the Application, for instance, if you include your name in your account. We refer to the information Users provider us, including the delivery location a User provides, and any Personal Information a User provides us as the "Information."

 How We Collect Information 

From Users

We collect information in a number of ways. First, Users provide us with Information when they provide a delivery location or otherwise include Personal Information in their account.

Technology

We also use technology to collect certain information automatically, like your Internet Protocol ("IP") address (which is the automatic number assigned to your computer by your Internet service provider when you surf the Web, or unique device identifier ("UDID"), international mobile equipment identity ("IMEI"), mobile equipment identifier ("MEID") or media access control "MAC") address; computer operating system (e.g., Microsoft Windows, Mac OS); your browser (e.g., Internet Explorer, Firefox); websites visited before or after you visit the Application; pages viewed and activities on the Application; and advertisements shown or clicked on. In addition, we use GPS and other location techniques to determine the general location of a Registered User's Device.

Cookies

We use cookies and other technologies as described below to gather information about the Users of the Application in order to know what information is or might be of interest to them. All information collected through cookies and other technologies is processed in accordance with this Privacy Notice.

Some cookies are managed by us, and others by our service providers. These cookies are used for a variety of purposes.

Some cookies enable services that you have specifically asked for. Other cookies are used to remember the choices you made (for example, the size of the font, or the language you prefer) in order to make it easier for you to use our Application when you return. Other cookies collect information about how Users use the Application. Finally, other cookies are used to collect information about your perceived interest in our products or services so that we can arrange for advertisements regarding these products or services to display on the Application or other sites that you visit on the Internet. This way, when you visit other sites that display advertisements, the advertisements that you see are more relevant to you.

These cookies are not linked to any contact information or identifying information, thus cookies do not tell us who you are, but they may identify your Device.

If you have any other questions about cookies and other technologies, please visit http://www.allaboutcookies.org/ or http://networkadvertising.org/ or contact us as indicated in the How to contact us section.

 How We Use the Information We Collect 

For Marketing and Business Development

When not precluded from doing so, we may use the information we have received from you or about you to solicit feedback from you, including through surveys or to send you marketing communications and promotional material about other products and services. 

To opt-out from receiving any communications from us, you need to delete the Application from your Device.

Analytics

We may aggregate (or have third parties aggregate) the Information we collect from Users and usage data in order to obtain statistical information, such as to calculate the percentage of users in a certain area or location. We use Aggregated Information to understand how the Application is used, for research or product development, for example, to measure interest in, or monitor the use of any content, product, services or promotions that we provide through the Application, to improve the content, products, services or promotions, and for the technical administration of the Application.

Investigations

We may use your information to prevent or investigate potentially prohibited or illegal activities or to enforce our Terms of Use.

To Defend or Enforce our Rights

We may use or share your information to establish or exercise our legal rights; to respond to a breach of our Terms of Use; when we believe it is appropriate to protect the Application, our property and rights or those of a third party; to protect ourselves and the security and safety of our company, our customers or others; and to investigate, prevent, take action against, or stop any fraudulent, illegal, unethical, or legally actionable activity, in connection with the Application.

 Who We Share Your Information With 

Our Workforce

wAI employees and independent contractors need to have access to the Information we have collected about you to carry out their duties and obligations, such as to provide customer support, respond to inquiries, or correct an error. Only the minimum amount of Information will be made available to them as needed and in accordance with their responsibilities. They are required to ensure at all times the confidentiality and security of your Information.

Service Providers

We may engage certain third parties to perform services including, without limitation, hosting and maintenance, customer relationship, storage, database management, collection, fraud prevention, business analytics, chat, website analytics, website optimization, lead scoring, retargeting, direct marketing campaign, or similar services. 

If wAI is Sold or Goes Bankrupt

If any or all of the assets of wAI are acquired by, or if wAI merges with, another entity, or in the unlikely event of a bankruptcy, we may disclose, share or transfer some or all of your Information to or with this entity in preparation of the transaction, as part of the due diligence, or after the transaction has been consummated, and we may transfer your Information after the transaction has been consummated so that the successor entity can continue providing the Application to our Users. If the recipient of the Information has practices regarding Personal Information that do not substantially meet the substance of this Privacy Notice, you will be given the opportunity not to continue to use the Application and to have your information deleted.

Compliance with Laws and Third-Party Requests

wAI cooperates with government and law enforcement officials or private parties to enforce and comply with the law. We may disclose any information about you to government or law enforcement officials or private parties as we, in our reasonable discretion, believe necessary or appropriate to respond to and defend against legal claims, respond to legal process (including a facially valid subpoena, warrant, court order or another legal process), or otherwise as required by law.

Please note that we may not be able to notify you of a request for the disclosure of your Information as described above, either because it might be prohibited by law, or because doing so would jeopardize an investigation of illegal or fraudulent activity, or because we do not have your contact information.

 Users' Rights 

We want our users to enjoy their visit to and use of the Application, and we respect their privacy. To this end, we provide numerous privacy choices.

While we have tried to provide all tools necessary so that Users can manage their interaction with us, as listed below, you may prefer to interact directly with us. In this case, be aware that you can contact us at any time with your questions or requests for assistance. Please refer to the How to contact us section.

Right to Access Your Information

You may access the Information we have regarding you by contacting us as indicated in the How to Contact Us. In addition, you may obtain a copy (electronic or physical) of this information by requesting it in the same manner. If the requested information is no longer available or cannot be produced using reasonably commercial means, or if the burden or expense of accessing it would be disproportionate to the risks to you, we may deny your request and we will provide you with an explanation for this denial.

Right to Amend, Correct, Substitute or Delete Information

You may request that we amend, correct, substitute, or delete information maintained and/or stored by us if you believe that it is not accurate, timely, complete, relevant, or necessary to accomplish our services. To do so, please let us know what you need, by contacting us as indicated in the How to Contact Us. If the requested information is no longer available or cannot be modified or deleted using reasonably commercial means, or if the burden or expense of deleting it would be disproportionate to the risks to you, we may deny your request and we will provide you with an explanation for this denial.

Right to Block Marketing Communications

If you no longer wish to receive marketing information or communications from us or from our affiliate entities, you must delete the Application from your Device.

 California Disclosures 

Do Not Track

California law requires that website operators disclose how they respond to a "Do Not Track" signal. However, because there is not yet a common understanding of how to interpret Do Not Track signals, we do not currently respond to Do Not Track signals, if any, that we might receive from browsers. We will continue to work with the online industry to define a common understanding of how to treat Do Not Track signals.

To learn more about online behavioral advertising, and/or to opt-out of this type of advertising, please visit the Network Advertising Initiative website or the Digital Advertising Alliance website. You can also contact us as indicated in the How to Contact Us section.

Third-Party Cookies

California law requires that website operators disclose whether third parties may collect personally identifiable information about an individual's online activities. We allow third parties with which we have a separate agreement to use cookies or other technologies to collect information about Users' visit to the Application. These third parties may include business partners, which may collect information when you view or interact with certain areas of the Application, and advertising networks, which may collect information about your interests or preferences, so that they can display promotional material tailored to your apparent interest on the Application or across the Internet.

We do not share with these third parties any information that would readily identify you, such as an email address, but these third parties may have access to information about your device, such as an IP or MAC address. We do not have access to, or control over, the technologies that these third parties may use to collect information about your interests.

 Transfer of Personal Information; International Visitors 

The Services are provided from the United States. If you are located outside of the United States, any information you provide to us may be transferred out of your country and into the United States. You understand that data stored in the United States may be subject to lawful requests by the courts or law enforcement authorities in the United States. Personally identifiable information collected through the Services may be stored and processed in the United States or, if and as applicable for international Users, any other country in which wAI or its affiliates, subsidiaries or service providers maintain facilities. If your Personal Information is transferred to a country other than your home country, we will take measures to protect it with appropriate contract clauses or other applicable safeguards.

If you are an international visitor, you acknowledge that by providing your Personal Information, you are: (a) permitting the transfer of your Personal Information to the United States which may not have the same data protection laws as the country in which you reside; and (b) permitting the use of your Personal Information in accordance with this Privacy Notice.

Subject to local law, you may also have certain rights regarding information that we have collected and that is related to you. For example, if you are located in the European Union with rights under the General Data Protection Regulation ("GDPR"), you have the right to withdraw previously provided consent for our processing of your "personal data" as such term is defined under the GDPR, by contacting us at Privacy@prescientsecurity.com. Such individuals also have the following rights:

Right to access -- In accordance with Article 15 of the GDPR, this right allows individuals to obtain confirmation as to whether or not personal data concerning him or her is being processed and provides access to such personal data. It also allows individuals to request details of the processing of his or her personal data, including, without limitation, categories of recipients to whom the personal data has been or will be disclosed and the purposes of the processing.

• Right to rectify -- In accordance with Article 16 of the GDPR, this right allows individuals to rectify any inaccurate personal data about him or her.

• Right to restrict processing -- This right allows individuals to block or suppress processing of personal data under certain circumstances in accordance with Article 18 of the GDPR.

• Right to be forgotten -- This right is also known as the "right to erasure." In accordance with Article 17 of the GDPR, it is an individual's right to have personal data erased or to prevent processing in specific circumstances.

• Right of data portability -- In accordance with Article 20 of the GDPR, this right allows individuals to move, copy or transfer personal data from one place to another in a secure manner without interrupting the integrity and usability of the information.

• Right to object to processing -- In accordance with Article 21 of the GDPR, this right allows individuals to object to certain types of processing, including direct marketing, profiling and providing for purposes of scientific or historical research and statistics.

• Right to withdraw your consent - You shall have the right to withdraw your consent at any time with regard to the processing of the User Information in accordance with Article 7 para. 3 GDPR.

• Right to lodge a complaint - You may lodge a complaint with the supervisory authority in accordance with Article 77 para. 1 of the GDPR, if you feel that the processing of the data relating to you infringes the GDPR.

• Right to effective judicial remedy - You shall have the right to an effective judicial remedy where You consider that Your rights under the GDPR have been infringed as a result of the processing of Your personal data and the same is in non-compliance with the GDPR.

Legal Basis for Processing: We rely on the following legal basis to process your personal data: (i) it may be necessary for us to use and disclose your personal data for the performance and fulfillment of the contract between us and to provide you with our Services; (ii) if you specifically consent to certain uses of your personal data, we may use your personal data in a manner consistent with that consent; and (iii) we will also process, transfer, disclose and preserve personal data when we have a good faith belief that doing so is necessary.

To exercise any of the above rights, or if you have any questions or comments about the Privacy Notice or our privacy practices, please contact us at Privacy@prescientsecurity.com.

wAI employs administrative, physical, and electronic measures designed to protect your information from unauthorized access, loss, misuse, disclosure, alteration, and destruction.

When we need to transfer Information out of our firewall, we use industry-standard technological means to protect your information while in transit through the Internet. We use encryption and a comprehensive authentication protocol to provide reasonable security. However, please remember that no security system on the Internet is perfect.

 Limitation of Liability 

We exercise reasonable efforts to safeguard the security and confidentiality of your information; however, transmissions protected by industry standard technology and administered by humans cannot be guaranteed to be secure. We will not be liable for unauthorized disclosure of your Information that occurs through no fault of wAI including, but not limited to, errors in transmission, uses of your data by a third party, your failure to comply with your security obligations, and the unauthorized acts of wAI's employees.

 Links to Other Websites 

This Privacy Notice addresses only the use and disclosure of Information that we collect from you through the Application, through our interaction with you or from interaction with our business partners. The Application may contain links to other websites. The fact that we link to a website is not an endorsement, authorization or representation of our affiliation with that third party. We do not exercise control over third party websites. These other websites may place their own cookies or other files on your computer, collect data, or solicit personal information from you. They follow their own rules regarding the use or disclosure of the personal information you submit to them. We recommend that you to read the privacy policies or statements of these other websites.

 Disputes 

If you have any concerns or claims with respect to our Privacy Notice, please contact us as indicated in the How to Contact Us section. We will investigate and attempt to resolve any complaints and disputes regarding our use and disclosure of your information.

If the complaint or dispute cannot be resolved through our internal process, or wAI does not adequately respond to your question, the parties agree to arbitrate the dispute. Arbitration will be conducted by telephone and email, and if it must be done in person, it will be conducted in Queens County, New York, using the English language in accordance with the Arbitration Rules and Procedures of JAMS then in effect, by one commercial arbitrator with substantial experience in resolving intellectual property and commercial contract disputes, who shall be selected from the appropriate list of JAMS arbitrators in accordance with the Arbitration Rules and Procedures of JAMS. The prevailing party in the arbitration shall be entitled to receive reimbursement of its reasonable expenses (including reasonable attorneys' fees, expert witness fees and all other expenses) incurred in connection therewith. Judgment upon the award so rendered may be entered in a court having jurisdiction or application may be made to such court for judicial acceptance of any award and an order of enforcement, as the case may be. Notwithstanding the foregoing, each party shall have the right to institute an action in a court of proper jurisdiction for injunctive or other equitable relief pending a final decision by the arbitrator. For all purposes of this Agreement, the parties consent to exclusive jurisdiction and venue in the United States Federal Courts located in New York City.

 Updates 

This Privacy Notice may be updated from time to time in order to reflect changes in our practices. We will notify you of any material changes by posting the new Privacy Notice on the Application, and will obtain the necessary consents as may be required under applicable law if we seek to collect, use or disclose personal data for purposes other than those for which consent has been obtained.

Except as stated above, all changes will apply to the information that we have already collected, and to information that is collected after the effective date of the revised Notice. If any proposed change is unacceptable to you, you will have the right to ask for the deletion of your information. Your continued use of this Website after we make changes is deemed to be acceptance of those changes so you are advised to consult this Privacy Notice regularly for any changes.

 How to Contact Us 

If you have any questions, comments, concerns, complaints or claims with respect to the Site, other users of the Application, if your account has been compromised by a hacker or scammer, if another user is abusing, harassing, or stalking you, if you find that certain content displayed on the Application is inappropriate or prohibited by these Terms, or if you have any other concern, please contact us as indicated below. We will investigate and attempt to resolve the matter.

If you have any questions regarding this Privacy Notice or the Application, please contact us by email at Privacy@prescientsecurity.com. 

 Connect with wAI 
`;

export default function RegisterPage() {
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("user");
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);

  const { organizationId } = useParams();
  const isMobile = useMediaQuery("(max-width: 1305px)");

  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      terms: false,
    },

    validate: {
      name: (value) => {
        if (!value || value.trim() === "") {
          return "Name is required.";
        }
        if (!/^[A-Za-z\s]+$/.test(value)) {
          return "Invalid name. Only alphabets are allowed.";
        }
        return null;
      },
      email: (value) => {
        if (!value) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Invalid email address";
        return null;
      },
      terms: (value) => (value ? null : "You must agree to the terms"),
    },
  });

  const siteKey = import.meta.env.VITE_SITE_KEY;
  const VITE_API = import.meta.env.VITE_API;

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const onSubmit = async (values) => {
    try {
      setIsLoading(true);

      const payload = {
        name: values.name,
        email: values.email,
        hasAcceptedTerms: values.terms,  // ← YEH SAHI HAI
        organization: organizationId || null,
      };

      console.log("REGISTER PAYLOAD:", payload); // ← DEBUG

      const response = await api.post(`${API_URL}/auth/register`, payload);

      showSuccessNotification(response.data.message);
      navigate("/"); // ya /login

    } catch (error) {
      console.error("REGISTER ERROR:", error.response?.data);
      showErrorNotification(
        error.response?.data?.message || "Failed to register"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = () => {
    window.open(`${VITE_API}/auth/google`, "_self");
  };

  return (
    <div className="h-full min-h-screen flex flex-col md:flex-row items-center justify-center bg-[var(--bgGrey)]">
      <div className="w-full h-full min-h-screen flex flex-col md:flex-row p-5 ">
        <div className="!bg-[var(--primaryBlue)] text-white rounded-2xl hidden lg:flex flex-col justify-center w-full lg:w-1/2 m-[1%] ">
          <div className="relative">
            <Background />
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-[15%]">
              <Box className="w-full md:w-[85%] mx-auto">
                <Box className="w-full flex justify-center items-center">
                  {/* <img
                    src={Logo}
                    alt="wAI Logo"
                    className="mb-[15%] w-[20%]"
                  /> */}
                </Box>

                <Title className="text-[30px] leading-9 font-semibold mb-4">
                  Start Managing your Quizzes and <br />
                  Lectures
                </Title>
                <Text className="text-white text-[18px] font-normal text-opacity-70 mb-8 leading-6">
                  An easy platform to create and share courses and quizzes using
                  the
                  <br />
                  latest AI technology.
                </Text>

                <ul className="space-y-6 text-base">
                  <li className="flex items-start space-x-3">
                    <FreeCoursesIcon />
                    <Box>
                      <Text className="text-[20px]"> Free Courses</Text>
                      <Text className="text-white text-opacity-70 font-normal text-[16px]">
                        Access free courses, share your courses
                      </Text>
                    </Box>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FastEasyIcon />
                    <Box>
                      <Text className="text-[20px]">Fast & Easy</Text>
                      <Text className="text-white text-opacity-70 font-normal text-[16px]">
                        Get access instantly, easy downloads
                      </Text>
                    </Box>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CreateQuizIcon />
                    <Box>
                      <Text className="text-[20px]"> Create Quizzes</Text>
                      <Text className="text-white text-opacity-70 font-normal text-[16px]">
                        Quickly purchase quizzes, receive instant results
                      </Text>
                    </Box>
                  </li>
                  <li className="flex items-start space-x-3">
                    <AIQuizzesIcon />
                    <Box>
                      <Text className="text-[20px]"> AI Quizzes & Courses</Text>
                      <Text className="text-white text-opacity-70 font-normal text-[16px]">
                        Create quizzes and courses with the latest AI
                      </Text>
                    </Box>
                  </li>
                </ul>
              </Box>
            </div>
          </div>
        </div>

        <Container className="w-full lg:w-1/2 p-1 md:p-10">
          <div className="flex justify-end">
            <span className="text-gray-300 text-sm md:text-base">
              Already have an account?{" "}
              <Anchor
                href={organizationId ? `/${organizationId}/login` : "/"}
                className="!text-[var(--primaryBlue)]"
              >
                Login
              </Anchor>
            </span>
          </div>

          <Box className="flex flex-col justify-center h-[80vh] md:h-full w-full lg:w-[100%] ">
            <Group className="mb-4">
              <Title className="text-[28px] md:text-[34px] text-white font-bold">
                Register your Account!
              </Title>
            </Group>

            {/* {!organizationId && (
              <Group position="center" mt="md" className="w-full my-8 md:my-10">
                <SegmentedControl
                  fullWidth
                  radius={isMobile ? "sm" : "md"}
                  size={isMobile ? "sm" : "md"}
                  transitionDuration={500}
                  value={activeTab}
                  onChange={setActiveTab}
                  data={[
                    {
                      label: (
                        <Group spacing={isMobile ? "xs" : "md"}>
                          <IconUser
                            size={isMobile ? 14 : 18}
                            className={`${
                              activeTab === "user"
                                ? "text-white"
                                : "text-gray-300"
                            }`}
                          />
                          <Text
                            className={`${
                              activeTab === "user"
                                ? "text-white"
                                : "text-gray-300"
                            } ${isMobile ? "text-[12px]" : "text-[14px]"}`}
                          >
                            {isMobile
                              ? "Individual Learner"
                              : "Register as an Individual Learner"}{" "}
                          </Text>
                        </Group>
                      ),
                      value: "user",
                    },
                    {
                      label: (
                        <Group spacing={isMobile ? "xs" : "md"}>
                          <IconBuilding
                            size={isMobile ? 14 : 18}
                            className={`${
                              activeTab === "organization"
                                ? "text-white"
                                : "text-gray-300"
                            }`}
                          />
                          <Text
                            className={`${
                              activeTab === "organization"
                                ? "text-white"
                                : "text-gray-300"
                            } ${isMobile ? "text-[12px]" : "text-[14px]"}`}
                          >
                            {isMobile
                              ? "Organization"
                              : "Register as an organization"}{" "}
                          </Text>
                        </Group>
                      ),
                      value: "organization",
                    },
                  ]}
                  styles={{
                    root: {
                      backgroundColor: "#3a3a3a",
                      borderRadius: "9999px",
                      padding: isMobile ? "2px" : "4px",
                      width: "100%",
                    },
                    indicator: {
                      backgroundColor: "var(--primaryBlue)",
                      height: isMobile ? "30px" : "36px",
                      borderRadius: "22px",
                      boxShadow: "inset 0 0 0 1px rgba(75, 75, 75, 0.4)",
                      transition: "transform 0.3s ease",
                    },
                  }}
                />
              </Group>
            )} */}

            {activeTab === "user" ? (
              <>
                <form onSubmit={form.onSubmit(onSubmit)}>
                  <CustomTextInput
                    label="Name"
                    placeholder="Your name"
                    value={form.values.name}
                    onChange={(e) => form.setFieldValue("name", e.target.value)}
                    error={form.errors.name}
                    styles={{
                      label: { color: "white" },
                      input: {
                        backgroundColor: "#3a3a3a",
                        color: "white",
                        borderColor: "#4b4b4b",
                        "&:focus": { borderColor: "#427A8A", outline: "none" },
                      },
                      error: { color: "#ff4d4d" },
                    }}
                  />

                  <CustomTextInput
                    label="Email"
                    placeholder="email@example.com"
                    value={form.values.email}
                    onChange={(e) =>
                      form.setFieldValue("email", e.target.value)
                    }
                    error={form.errors.email}
                    styles={{
                      label: { color: "white" },
                      input: {
                        backgroundColor: "#3a3a3a",
                        color: "white",
                        borderColor: "#4b4b4b",
                        "&:focus": { borderColor: "#427A8A", outline: "none" },
                      },
                      error: { color: "#ff4d4d" },
                    }}
                  />

                  {/* <div className="flex flex-row justify-start my-[2%]">
                    <ReCAPTCHA
                      sitekey={siteKey}
                      onChange={handleRecaptchaChange}
                    />
                  </div> */}

                  <Group
                    position="apart"
                    className="mb-4 flex flex-col justify-start items-start"
                  >
                    <div className="flex space-x-2">
                      <Checkbox
                        checked={form.values.terms}
                        onChange={(e) =>
                          form.setFieldValue("terms", e.currentTarget.checked)
                        }
                        color="gray"
                        styles={{
                          input: {
                            backgroundColor: "#3a3a3a",
                            borderColor: "#4b4b4b",
                          },
                        }}
                      />

                      <span className="text-gray-300 text-[13px] mt-1">
                        I agree to all the {"   "}
                        <a href="#" className="!text-[var(--primaryBlue)]">
                          Terms
                        </a>
                        {"    "}
                        and{" "}
                        <a
                          href="#"
                          className="!text-[var(--primaryBlue)]"
                          onClick={(e) => {
                            e.preventDefault();
                            setPrivacyPolicyOpen(true);
                          }}
                        >
                          Privacy policy
                        </a>
                      </span>
                    </div>

                    {form.errors.terms && (
                      <div className="text-red-500 text-sm">
                        {form.errors.terms}
                      </div>
                    )}
                  </Group>

                  <Button
                    fullWidth
                    size="md"
                    className="!bg-[var(--primaryBlue)] text-white mt-[4%] rounded-xl"
                    type="submit"
                    loading={isLoading}
                    loaderProps={{ type: "dots", color: "white" }}
                  >
                    Create Account
                  </Button>
                </form>
                {/* <Button
                  variant="outline"
                  radius="lg"
                  size="md"
                  fullWidth
                  onClick={signInWithGoogle}
                  styles={() => ({
                    root: {
                      borderColor: "#437ABA",
                      color: "#437ABA",
                      backgroundColor: "transparent",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: "10px",
                      "&:hover": {
                        backgroundColor: "rgba(82, 49, 120, 0.1)",
                      },
                    },
                  })}
                >
                  <Image src={google} />
                  <Text size="md" className="font-bold mx-2">
                    Sign-up with Google
                  </Text>
                </Button> */}
              </>
            ) : (
              <OrganizationRegistration />
            )}
          </Box>
        </Container>
      </div>
      <Modal
        opened={privacyPolicyOpen}
        onClose={() => setPrivacyPolicyOpen(false)}
        title="Privacy Policy"
        size="lg"
        styles={{
          body: { backgroundColor: "#1A1A1B", color: "white" },
          title: { color: "white" },
          header: { backgroundColor: "#1A1A1B" },
        }}
      >
        <ScrollArea style={{ height: 500 }}>
          <div style={{ whiteSpace: "pre-line", padding: "0 15px" }}>
            {privacyPolicyContent}
          </div>
        </ScrollArea>
      </Modal>
    </div>
  );
}
