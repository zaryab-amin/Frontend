import { useForm } from "@mantine/form";
import {
  Button,
  Checkbox,
  Group,
  Text,
  Title,
  Container,
  PasswordInput,
  Anchor,
  Box,
  Image,
  Modal,
  ScrollArea,
  ActionIcon,
} from "@mantine/core";
import Logo from "../../assets/prescientLogo.png";
import { CustomTextInput } from "../../components/CustomInputField";
import { API_URL } from "../../config";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../../components/CustomToast";
import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { api } from "../../config/api";
import { FirstSvg, FourthSvg, SecondSvg, ThirdSvg } from "../../utils/SvgIcons";
import google from "../../assets/googleIcon.png";
import { Link, useLocation, useParams } from "react-router-dom";
import { useQueryParam } from "../../hooks/userQueryParams";
import { useNavigate } from "react-router-dom";
import { useAcademyStore } from "../../store/useStore";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

export default function LoginPage() {
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const queryParam = useQueryParam();
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();
  
  const notificationShownRef = useRef(false);

  const { organizationId } = useParams();

  const form = useForm({
    initialValues: {
      email: "",
      password:"",
      terms: false,
    },

    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Please enter a valid email address.",
      password: (value) => (value.length >= 6 ? null : "Password too short"),
      terms: (value) => (value ? null : "You must agree to the terms"),
    },
  });

  const VITE_API = import.meta.env.VITE_API;

  const siteKey = import.meta.env.VITE_SITE_KEY;

  useEffect(() => {
    const message = queryParam.get("message");
    if (message && !notificationShownRef.current) {
      showErrorNotification(message);
      notificationShownRef.current = true;
    }
  }, [queryParam]);

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const handleRecaptchaExpired = () => {
    setRecaptchaValue(null);
  };

  const onSubmit = async (values) => {
    setIsLoading(true);
    try {
      const payload = {
        email: values.email,
        password: values.password,
      };
      if (organizationId) {
        payload.organization = organizationId;
      }

      const response = await api.post("/auth/login", payload);

      const { token, user, trialInfo, trialExpired } = response.data;

      localStorage.setItem("token", token.accessToken);
      localStorage.setItem("refreshToken", token.refreshToken);
      localStorage.setItem("user", JSON.stringify(user));

      const academyStore = useAcademyStore.getState();
      academyStore.setAuthenticated(true);
      academyStore.setToken(token.accessToken);
      academyStore.setUser(user, user.role || "user");
      if (trialInfo) {
        academyStore.setTrialInfo(trialInfo, trialExpired);
      }

      showSuccessNotification("Login successful!");
      navigate("/home", { replace: true });

    } catch (error) {
      console.error("LOGIN CATCH ERROR:", error); // ← YEH NHI CHALNA CHAHIYE
      const message = error.response?.data?.message || "Login failed";
      showErrorNotification(message);
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = () => {
    window.open(
      `${VITE_API}/auth/google?organizationId=${
        organizationId === undefined ? "null" : organizationId
      }`,
      "_self"
    );
  };

  const sharedInputStyles = {
  label: {
    color: "white",
    fontSize: "14px",
    fontWeight: 600, 
    marginBottom: "6px",
    lineHeight: "18px",
  },
  input: {
    backgroundColor: "#3a3a3a",
    color: "white",
    borderColor: "#4b4b4b",
    height: "44px",
    fontSize: "16px",
    padding: "10px 12px",
    lineHeight: "20px",
    boxSizing: "border-box",
    "&:focus": { borderColor: "#427A8A", outline: "none" },
  },
  rightSection: {
    height: "100%",
    display: "flex",
    alignItems: "center",
  },
  root: {
    width: "100%",
  },
  wrapper: {
    width: "100%",
  },
  error: {
    color: "#ff4d4d",
    marginTop: "6px",
    fontSize: "13px",
  },
};


  return (
    <div className="h-full min-h-screen flex flex-col md:flex-row items-center justify-center bg-cover bg-center bg-app-background">
      <div className="w-full h-full min-h-screen flex flex-col md:flex-row p-5 bg-[var(--bgGrey)]">
        {/* Left Section */}
        <div className="!bg-[var(--primaryBlue)] p-8 md:p-4 text-white rounded-2xl hidden lg:flex flex-col justify-center w-full md:w-1/2 m-[1%]">
          <Box className="flex flex-col justify-center items-center space-y-[10%] w-full mx-auto">
            <div className="relative w-[737px] h-[738px]">
              <FirstSvg />
              <SecondSvg />
              <ThirdSvg />
              <FourthSvg />

              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-[15%]">
                <Title className="text-[30px] font-semibold text-white">
                  Welcome To
                </Title>
                <Text className="text-white text-center text-opacity-70 text-2xl md:text-[50px]">
                  wAI
                </Text>
                <Text className="text-white text-center text-opacity-70 text-sm md:text-base">
                  An easy platform to create and share courses and <br />{" "}
                  quizzes using the latest AI technology
                </Text>
              </div>
            </div>
          </Box>
        </div>

        {/* Right Section */}
        <Container className="w-full lg:w-1/2 p-2 md:p-10 bg-[var(--bgGrey)]">
          <div className="flex justify-end">
            <span className="text-gray-300 font-semibold">
              Don&#39;t have an account?{" "}
              <Anchor
                href={
                  organizationId ? `/${organizationId}/register` : "/register"
                }
                className="!text-[var(--primaryBlue)]"
              >
                Register
              </Anchor>
            </span>
          </div>

          <Box className="flex flex-col justify-center h-[80vh] lg:h-full w-full lg:w-[75%] ">
            <Group className="mb-4">
              <Title className="text-[28px] md:text-[34px] text-white font-bold">
                Welcome Back 👋
              </Title>
            </Group>

            <form onSubmit={form.onSubmit(onSubmit)} className="space-y-5">
              <div className="w-full">
              <CustomTextInput
                label="Email"
                placeholder="email@example.com"
                value={form.values.email}
                onChange={(e) => form.setFieldValue("email", e.target.value)}
                error={form.errors.email}
                styles={sharedInputStyles}
              />
            </div>

            <div className="w-full">
              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                required
                {...form.getInputProps("password")}
                visibilityToggleIcon={({ reveal }) =>
                  reveal ? (
                    <ActionIcon
                      size="sm"
                      onClick={() => setShowPassword(false)}
                      style={{ height: 28, width: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <IconEyeOff size={16} />
                    </ActionIcon>
                  ) : (
                    <ActionIcon
                      size="sm"
                      onClick={() => setShowPassword(true)}
                      style={{ height: 28, width: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <IconEye size={16} />
                    </ActionIcon>
                  )
                }
                visible={showPassword}
                styles={{
                  ...sharedInputStyles,
                  input: { ...sharedInputStyles.input, paddingRight: "44px" },
                }}
              />
            </div>
              <Group
                position="apart"
                className="mt-3 mb-6 flex flex-col justify-start items-start"
              >
                <div className="flex space-x-2 items-start">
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
                  <span className="text-gray-300 font-semibold text-[14px] leading-5">
                    I agree to all the {"   "}
                    <a href="#" className="!text-[var(--primaryBlue)]">
                      Terms
                    </a>{" "}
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
                className="!bg-[var(--primaryBlue)] text-white mt-5 rounded-xl transition duration-300"
                type="submit"
                loading={isLoading}
                loaderProps={{ type: "dots", color: "white" }}
              >
                Login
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
                  color: "#427A8A",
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
              <Text
                size="md"
                className="font-bold mx-2 !text-[var(--primaryBlue)]"
              >
                Sign-in with Google
              </Text>
            </Button> */}
          </Box>
        </Container>
      </div>

      {/* Privacy Policy Modal */}
      <Modal
        opened={privacyPolicyOpen}
        onClose={() => setPrivacyPolicyOpen(false)}
        title="Privacy Policy"
        size="lg"
      >
        <ScrollArea style={{ height: 500 }}>
          <ul style={{ whiteSpace: "pre-line", padding: "0 15px" }}>
            {/* {privacyPolicyContent} */}
            <h3>wAI - Software as a Service Agreement</h3>
            <p>
              This Software as a Service Agreement (this "Agreement"), effective
              as of the date of signature below (the "Effective Date"), is by
              and between wAI Management LLC, a Tennessee limited liability
              company (together with its affiliates, wAI LLC and wAI,
              "Provider"), and Customer identified as a signatory, ("Customer").
              Provider and Customer may be referred to herein collectively as
              the "Parties" or individually as a "Party."{" "}
            </p>
            <p>
              WHEREAS, Provider provides access to the Services to its
              customers; and
            </p>
            <p>
              WHEREAS, Customer desires to access the Services, and Provider
              desires to provide Customer access to the Services, subject to the
              terms and conditions of this Agreement.
            </p>
            <p>
              NOW, THEREFORE, in consideration of the mutual covenants, terms,
              and conditions set forth herein, and for other good and valuable
              consideration, the receipt and sufficiency of which are hereby
              acknowledged, the Parties agree as follows:
            </p>
            <ul className="space-y-4 list-disc pl-3">
              <li className="font-semibold underline">Definitions</li>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  "Aggregated Statistics" means data and information related to
                  Customer's use of the Services that is used by Provider in an
                  aggregate and anonymized manner, including to compile
                  statistical and performance information related to the
                  provision and operation of the Services.
                </li>
                <li>
                  "Authorized User" means Customer's employees, consultants,
                  contractors, and agents (i) who are authorized by Customer to
                  access and use the Services under the rights granted to
                  Customer pursuant to this Agreement and (ii) for whom access
                  to the Services has been purchased hereunder.
                </li>
                <li>
                  "Customer Data" means, other than Aggregated Statistics,
                  information, data, and other content, in any form or medium,
                  that is submitted, posted, or otherwise transmitted by or on
                  behalf of Customer or an Authorized User through the Services.
                  Customer Data also includes courses created and published by
                  Customer on the wAI Marketplace under the Business Premium
                  Account.
                </li>
                <li>
                  "Documentation" means Provider's user manuals, handbooks, and
                  guides relating to the Services provided by Provider to
                  Customer either electronically or in hard copy form/end user
                  documentation relating to the Services available at{" "}
                  <span className="text-blue-700 underline">
                    <Link to="/wAI.com.pk">www.wAI.com.pk.</Link>
                  </span>
                </li>
                <li>
                  "Provider IP" means the Services, the Documentation, and any
                  and all intellectual property provided to Customer or any
                  Authorized User in connection with the foregoing. For the
                  avoidance of doubt, Provider IP includes Aggregated Statistics
                  and any information, data, or other content derived from
                  Provider's monitoring of Customer's access to or use of the
                  Services, but does not include Customer Data.
                </li>
                <li>
                  "Services" means the software-as-a-service offering described
                  in Exhibit A.{" "}
                </li>
                <li>
                  "Third-Party Products" means any third-party products
                  described in Exhibit A provided with or incorporated into the
                  Services.
                </li>
              </ul>
              <li className="font-semibold underline">Access and Use.</li>

              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="underline">Provision of Access.</span>{" "}
                  Subject to the terms and conditions of this Agreement,
                  Provider hereby grants Customer a non-exclusive,
                  non-transferable (except in compliance with{" "}
                  <span className="bg-gray-300">Section 12(g)</span>) right to
                  access and use the Services during the Term, solely for use by
                  Authorized Users in accordance with the terms and conditions
                  herein. Such use is limited to Customer's internal use.
                  Provider shall provide to Customer the necessary passwords and
                  network links or connections to allow Customer to access the
                  Services.{" "}
                </li>
                <li>
                  <span className="underline">Documentation License</span>{" "}
                  Subject to the terms and conditions contained in this
                  Agreement, Provider hereby grants to Customer a non-exclusive,
                  non-sublicensable, non-transferable (except in compliance with{" "}
                  <span className="bg-gray-300">Section 12(g)</span>) license to
                  use the Documentation during the Term solely for Customer's
                  internal business purposes in connection with its use of the
                  Services.{" "}
                </li>
                <li>
                  <span className="underline">Use Restrictions. </span> Customer
                  shall not use the Services for any purposes beyond the scope
                  of the access granted in this Agreement. Customer shall not at
                  any time, directly or indirectly, and shall not permit any
                  Authorized Users to: (i) copy, modify, or create derivative
                  works of the Services or Documentation, in whole or in part;
                  (ii) rent, lease, lend, sell, license, sublicense, assign,
                  distribute, publish, transfer, or otherwise make available the
                  Services or Documentation; (iii) reverse engineer,
                  disassemble, decompile, decode, adapt, or otherwise attempt to
                  derive or gain access to any software component of the
                  Services, in whole or in part; (iv) remove any proprietary
                  notices from the Services or Documentation; or (v) use the
                  Services or Documentation in any manner or for any purpose
                  that infringes, misappropriates, or otherwise violates any
                  intellectual property right or other right of any person, or
                  that violates any applicable law.{" "}
                </li>
                <li>
                  <span className="underline">Reservation of Rights.</span>{" "}
                  Provider reserves all rights not expressly granted to Customer
                  in this Agreement. Except for the limited rights and licenses
                  expressly granted under this Agreement, nothing in this
                  Agreement grants, by implication, waiver, estoppel, or
                  otherwise, to Customer or any third party any intellectual
                  property rights or other right, title, or interest in or to
                  the Provider IP.
                </li>
                <li>
                  <span className="underline">Suspension.</span> Notwithstanding
                  anything to the contrary in this Agreement, Provider may
                  temporarily suspend Customer's and any Authorized User's
                  access to any portion or all of the Services if: (i) Provider
                  reasonably determines that (A) there is a threat or attack on
                  any of the Provider IP; (B) Customer's or any Authorized
                  User's use of the Provider IP disrupts or poses a security
                  risk to the Provider IP or to any other customer or vendor of
                  Provider; (C) Customer, or any Authorized User, is using the
                  Provider IP for fraudulent or illegal activities; (D) subject
                  to applicable law, Customer has ceased to continue its
                  business in the ordinary course, made an assignment for the
                  benefit of creditors or similar disposition of its assets, or
                  become the subject of any bankruptcy, reorganization,
                  liquidation, dissolution, or similar proceeding; or (E)
                  Provider's provision of the Services to Customer or any
                  Authorized User is prohibited by applicable law; (ii) any
                  vendor of Provider has suspended or terminated Provider's
                  access to or use of any third-party services or products
                  required to enable Customer to access the Services; or (iii)
                  in accordance with{" "}
                  <span className="bg-gray-300">Section 5(a)(iii)</span> (any
                  such suspension described in subclause (i), (ii), or (iii), a{" "}
                  <span className="font-semibold">“Service Suspension”</span>).
                  Provider shall use commercially reasonable efforts to provide
                  written notice of any Service Suspension to Customer and to
                  provide updates regarding resumption of access to the Services
                  following any Service Suspension. Provider shall use
                  commercially reasonable efforts to resume providing access to
                  the Services as soon as reasonably possible after the event
                  giving rise to the Service Suspension is cured. Provider will
                  have no liability for any damage, liabilities, losses
                  (including any loss of data or profits), or any other
                  consequences that Customer or any Authorized User may incur as
                  a result of a Service Suspension.{" "}
                </li>
                <li>
                  <span className="underline">Aggregated Statistics.</span>{" "}
                  Notwithstanding anything to the contrary in this Agreement,
                  Provider may monitor Customer's use of the Services and
                  collect and compile Aggregated Statistics. As between Provider
                  and Customer, all right, title, and interest in Aggregated
                  Statistics, and all intellectual property rights therein,
                  belong to and are retained solely by Provider. Customer
                  acknowledges that Provider may compile Aggregated Statistics
                  based on Customer Data input into the Services. Customer
                  agrees that Provider may (i) make Aggregated Statistics
                  publicly available in compliance with applicable law, and (ii)
                  use Aggregated Statistics to the extent and in the manner
                  permitted under applicable law; provided that such Aggregated
                  Statistics do not identify Customer or Customer's Confidential
                  Information.
                </li>
              </ul>
              <li className="font-semibold underline">
                Customer Responsibilities.
              </li>

              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="underline">General</span> Customer is
                  responsible and liable for all uses of the Services and
                  Documentation resulting from access provided by Customer,
                  directly or indirectly, whether such access or use is
                  permitted by or in violation of this Agreement. Without
                  limiting the generality of the foregoing, Customer is
                  responsible for all acts and omissions of Authorized Users,
                  and any act or omission by an Authorized User that would
                  constitute a breach of this Agreement if taken by Customer
                  will be deemed a breach of this Agreement by Customer.
                  Customer shall use reasonable efforts to make all Authorized
                  Users aware of this Agreement's provisions as applicable to
                  such Authorized User's use of the Services and shall cause
                  Authorized Users to comply with such provisions.
                </li>
                <li>
                  <span className="underline">General</span> Provider may from
                  time to time make Third-Party Products available to Customer.
                  For purposes of this Agreement, such Third-Party Products are
                  subject to their own terms and conditions and the applicable
                  flow-through provisions referred to in{" "}
                  <span className="bg-gray-300">Exhibit A.</span> If Customer
                  does not agree to abide by the applicable terms for any such
                  Third-Party Products, then Customer should not install or use
                  such Third-Party Products.
                </li>
                <li>
                  <span className="underline">Support</span> This Agreement does
                  not entitle Customer to any support for the Services.
                </li>
              </ul>

              <li className="font-semibold underline">Fees and Payment. </li>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="underline">Frees</span> Customer shall pay
                  Provider the fees{" "}
                  <span className="bg-gray-300">("Fees")</span> as set forth in{" "}
                  <span className="bg-gray-300">Exhibit A</span> without offset
                  or deduction. Customer shall make all payments hereunder in US
                  dollars on or before the due date set forth in{" "}
                  <span className="bg-gray-300">Exhibit A.</span>
                </li>
                <li>
                  <span className="underline">Taxes</span> All Fees and other
                  amounts payable by Customer under this Agreement are exclusive
                  of taxes and similar assessments. Customer is responsible for
                  all sales, use, and excise taxes, and any other similar taxes,
                  duties, and charges of any kind imposed by any federal, state,
                  or local governmental or regulatory authority on any amounts
                  payable by Customer hereunder, other than any taxes imposed on
                  Provider's income.
                </li>
              </ul>

              <li className="font-semibold underline">
                Confidential Information.{" "}
              </li>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  From time to time during the Term, either Party may disclose
                  or make available to the other Party information about its
                  business affairs, products, confidential intellectual
                  property, trade secrets, third-party confidential information,
                  and other sensitive or proprietary information[, whether
                  orally or in written, electronic, or other form or media/in
                  written or electronic form or media], [that is/and whether or
                  not] marked, designated, or otherwise identified as
                  "confidential" (collectively,{" "}
                  <span className="font-semibold">
                    "Confidential Information"
                  </span>
                  ). Confidential Information does not include information that,
                  at the time of disclosure is: (a) in the public domain; (b)
                  known to the receiving Party at the time of disclosure; (c)
                  rightfully obtained by the receiving Party on a
                  non-confidential basis from a third party; or (d)
                  independently developed by the receiving Party. The receiving
                  Party shall not disclose the disclosing Party's Confidential
                  Information to any person or entity, except to the receiving
                  Party's employees who have a need to know the Confidential
                  Information for the receiving Party to exercise its rights or
                  perform its obligations hereunder. Notwithstanding the
                  foregoing, each Party may disclose Confidential Information to
                  the limited extent required (i) in order to comply with the
                  order of a court or other governmental body, or as otherwise
                  necessary to comply with applicable law, provided that the
                  Party making the disclosure pursuant to the order shall first
                  have given written notice to the other Party and made a
                  reasonable effort to obtain a protective order; or (ii) to
                  establish a Party's rights under this Agreement, including to
                  make required court filings. On the expiration or termination
                  of the Agreement, the receiving Party shall promptly return to
                  the disclosing Party all copies, whether in written,
                  electronic, or other form or media, of the disclosing Party's
                  Confidential Information, or destroy all such copies and
                  certify in writing to the disclosing Party that such
                  Confidential Information has been destroyed. Each Party's
                  obligations of non-disclosure with regard to Confidential
                  Information are effective as of the Effective Date and will
                  expire five years from the date first disclosed to the
                  receiving Party; provided, however, with respect to any
                  Confidential Information that constitutes a trade secret (as
                  determined under applicable law), such obligations of
                  non-disclosure will survive the termination or expiration of
                  this Agreement for as long as such Confidential Information
                  remains subject to trade secret protection under applicable
                  law.
                </li>
              </ul>

              <li className="font-semibold underline">
                Intellectual Property Ownership; Feedback.{" "}
              </li>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="font-semibold">Provider IP.</span> Customer
                  acknowledges that, as between Customer and Provider, Provider
                  owns all right, title, and interest, including all
                  intellectual property rights, in and to the Provider IP and,
                  with respect to Third-Party Products, the applicable
                  third-party providers own all right, title, and interest,
                  including all intellectual property rights, in and to the
                  Third-Party Products.{" "}
                </li>
                <li>
                  <span className="font-semibold">Customer Data.</span> Provider
                  acknowledges that, as between Provider and Customer, Customer
                  owns all right, title, and interest, including all
                  intellectual property rights, in and to the Customer Data.
                  Customer hereby grants to Provider a non-exclusive,
                  royalty-free, worldwide license to reproduce, distribute, and
                  otherwise use and display the Customer Data and perform all
                  acts with respect to the Customer Data as may be necessary for
                  Provider to provide the Services to Customer, and a
                  non-exclusive, perpetual, irrevocable, royalty-free, worldwide
                  license to reproduce, distribute, modify, and otherwise use
                  and display Customer Data incorporated within the Aggregated
                  Statistics.
                </li>
                <li>
                  <span className="font-semibold">Feedback.</span> If Customer
                  or any of its employees or contractors sends or transmits any
                  communications or materials to Provider by mail, email,
                  telephone, or otherwise, suggesting or recommending changes to
                  the Provider IP, including without limitation, new features or
                  functionality relating thereto, or any comments, questions,
                  suggestions, or the like{" "}
                  <span className="font-semibold">("Feedback")</span>, Provider
                  is free to use such Feedback irrespective of any other
                  obligation or limitation between the Parties governing such
                  Feedback. Customer hereby assigns to Provider on Customer's
                  behalf, and on behalf of its employees, contractors, and/or
                  agents, all right, title, and interest in, and Provider is
                  free to use, without any attribution or compensation to any
                  party, any ideas, know-how, concepts, techniques, or other
                  intellectual property rights contained in the Feedback, for
                  any purpose whatsoever, although Provider is not required to
                  use any Feedback.
                </li>
              </ul>

              <li className="font-semibold underline">
                Limited Warranty and Warranty Disclaimer.{" "}
              </li>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  Provider warrants that the Services will conform in all
                  material respects to the service levels set forth in{" "}
                  <span className="font-semibold">Exhibit B</span> when accessed
                  and used in accordance with the Documentation. Provider does
                  not make any representations or guarantees regarding uptime or
                  availability of the Services unless specifically identified in{" "}
                  <span className="font-semibold">Exhibit B.</span> The remedies
                  set forth in <span className="font-semibold">Exhibit B</span>{" "}
                  are Customer's sole remedies and Provider's sole liability
                  under the limited warranty set forth in this Section 8(a).{" "}
                </li>
                <li>
                  EXCEPT FOR THE LIMITED WARRANTY SET FORTH IN{" "}
                  <span className="bg-gray-300">SECTION 8(a)</span>, THE
                  PROVIDER IP IS PROVIDED "AS IS" AND PROVIDER HEREBY DISCLAIMS
                  ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR
                  OTHERWISE. PROVIDER SPECIFICALLY DISCLAIMS ALL IMPLIED
                  WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
                  PURPOSE, TITLE, AND NON-INFRINGEMENT, AND ALL WARRANTIES
                  ARISING FROM COURSE OF DEALING, USAGE, OR TRADE PRACTICE.
                  EXCEPT FOR THE LIMITED WARRANTY SET FORTH IN SECTION 8(a),
                  PROVIDER MAKES NO WARRANTY OF ANY KIND THAT THE PROVIDER IP,
                  OR ANY PRODUCTS OR RESULTS OF THE USE THEREOF, WILL MEET
                  CUSTOMER'S OR ANY OTHER PERSON'S REQUIREMENTS, OPERATE WITHOUT
                  INTERRUPTION, ACHIEVE ANY INTENDED RESULT, BE COMPATIBLE OR
                  WORK WITH ANY SOFTWARE, SYSTEM, OR OTHER SERVICES, OR BE
                  SECURE, ACCURATE, COMPLETE, FREE OF HARMFUL CODE, OR ERROR
                  FREE.{" "}
                </li>
              </ul>

              <li className="font-semibold underline">Indemnification. </li>
              <ul className="space-y-4 list-disc pl-5">
                <li>Provider Indemnification</li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  Provider shall indemnify, defend, and hold harmless Customer
                  from and against any and all{" "}
                  <span className="font-semibold">losses</span>, damages,
                  liabilities, costs (including reasonable attorneys' fees)
                  ("Losses") incurred by Customer resulting from any{" "}
                  <span className="font-semibold">third-party claim,</span>{" "}
                  suit, action, or proceeding ("Third-Party Claim") that the
                  Services, or any use of the Services in accordance with this
                  Agreement, infringes or misappropriates such third party's US
                  intellectual property rights/US patents, copyrights, or trade
                  secrets, provided that Customer promptly notifies Provider in
                  writing of such Third-Party Claim, cooperates with Provider,
                  and allows Provider sole authority to control the defense and
                  settlement of such Third-Party Claim.{" "}
                </li>
                <li>
                  If a Third Party-Claim is made or appears possible, Customer
                  agrees to permit Provider, at Provider's sole discretion, to
                  (A) modify or replace the Services, or component or part
                  thereof, to make it non-infringing, or (B) obtain the right
                  for Customer to continue use. If Provider determines that
                  neither alternative is reasonably available, Provider may
                  terminate this Agreement, in its entirety or with respect to
                  the affected component or part, effective immediately on
                  written notice to Customer.{" "}
                </li>
                <li>
                  This{" "}
                  <span className="bg-gray-300 font-semibold">
                    Section 9(a)
                  </span>{" "}
                  will not apply to the extent that the alleged infringement
                  arises from: (A) use of the Services in combination with data,
                  software, hardware, equipment, or technology not provided by
                  Provider or authorized by Provider in writing; (B)
                  modifications to the Services not made by Provider; or (C)
                  Customer Data; or (D) Third-Party Products.{" "}
                </li>
              </ul>
              <ul className="space-y-4 list-disc pl-5">
                <li>Customer Indemnification.</li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  Customer shall indemnify, hold harmless, and, at Provider's
                  option, defend Provider from and against any Losses resulting
                  from any Third-Party Claim that the Customer Data, or any use
                  of the Customer Data in accordance with this Agreement,
                  infringes or misappropriates such third party's US
                  intellectual property rights and any Third-Party Claims based
                  on Customer's or any Authorized User's (i) negligence or
                  willful misconduct; (ii) use of the Services in a manner not
                  authorized by this Agreement; (iii) use of the Services in
                  combination with data, software, hardware, equipment, or
                  technology not provided by Provider or authorized by Provider
                  in writing; or (iv) modifications to the Services not made by
                  Provider, provided that Customer may not settle any
                  Third-Party Claim against Provider unless Provider consents to
                  such settlement, and further provided that Provider will have
                  the right, at its option, to defend itself against any such
                  Third-Party Claim or to participate in the defense thereof by
                  counsel of its own choice.{" "}
                </li>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li>Sole Remedy</li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  THIS SECTION 9 SETS FORTH CUSTOMER'S SOLE REMEDIES AND
                  PROVIDER'S SOLE LIABILITY AND OBLIGATION FOR ANY ACTUAL,
                  THREATENED, OR ALLEGED CLAIMS THAT THE SERVICES INFRINGE,
                  MISAPPROPRIATE, OR OTHERWISE VIOLATE ANY INTELLECTUAL PROPERTY
                  RIGHTS OF ANY THIRD PARTY.{" "}
                </li>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li>Limitations of Liability. </li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  IN NO EVENT WILL PROVIDER BE LIABLE UNDER OR IN CONNECTION
                  WITH THIS AGREEMENT UNDER ANY LEGAL OR EQUITABLE THEORY,
                  INCLUDING BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE),
                  STRICT LIABILITY, AND OTHERWISE, FOR ANY: (a) CONSEQUENTIAL,
                  INCIDENTAL, INDIRECT, EXEMPLARY, SPECIAL, ENHANCED, OR
                  PUNITIVE DAMAGES; (b) INCREASED COSTS, DIMINUTION IN VALUE OR
                  LOST BUSINESS, PRODUCTION, REVENUES, OR PROFITS; (c) LOSS OF
                  GOODWILL OR REPUTATION; (d) USE, INABILITY TO USE, LOSS,
                  INTERRUPTION, DELAY, OR RECOVERY OF ANY DATA, OR BREACH OF
                  DATA OR SYSTEM SECURITY; OR (e) COST OF REPLACEMENT GOODS OR
                  SERVICES, IN EACH CASE REGARDLESS OF WHETHER PROVIDER WAS
                  ADVISED OF THE POSSIBILITY OF SUCH LOSSES OR DAMAGES OR SUCH
                  LOSSES OR DAMAGES WERE OTHERWISE FORESEEABLE. IN NO EVENT WILL
                  PROVIDER'S AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO
                  THIS AGREEMENT UNDER ANY LEGAL OR EQUITABLE THEORY, INCLUDING
                  BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT
                  LIABILITY, AND OTHERWISE EXCEED THE TOTAL AMOUNTS PAID TO
                  PROVIDER UNDER THIS AGREEMENT IN THE 12-MONTH PERIOD PRECEDING
                  THE EVENT GIVING RISE TO THE CLAIM OR $500.00, WHICHEVER IS
                  LESS.{" "}
                </li>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li>Term and Termination. </li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  <span className="font-semibold">Term.</span> The initial term
                  of this Agreement begins on the Effective Date and, unless
                  terminated earlier pursuant to this Agreement's express
                  provisions, will continue in effect until one year from such
                  date (the{" "}
                  <span className="font-semibold">"Initial Term"</span>). This
                  Agreement will automatically renew for up to two additional
                  successive 1-year term unless earlier terminated pursuant to
                  this Agreement's express provisions or either Party gives the
                  other Party written notice of non-renewal at least 30 days
                  prior to the expiration of the then-current term (each a{" "}
                  <span className="font-semibold">"Renewal Term"</span> and
                  together with the Initial Term, the{" "}
                  <span className="font-semibold">"Term"</span>).{" "}
                </li>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li>Termination.</li>
              </ul>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  In addition to any other express termination right set forth
                  in this{" "}
                </li>
                <div className="pl-5">
                  <li>Agreement</li>
                </div>
                <li>
                  Provider may terminate this Agreement, effective on written
                  notice to Customer, if Customer: (A) fails to pay any amount
                  when due hereunder, and such failure continues more than 30
                  days after Provider's delivery of written notice thereof; or
                  (B) breaches any of its obligations under Section 2(c) or
                  Section 6;
                </li>
                <li>
                  either Party may terminate this Agreement, effective on
                  written notice to the other Party, if the other Party
                  materially breaches this Agreement, and such breach: (A) is
                  incapable of cure; or (B) being capable of cure, remains
                  uncured 30 days after the non-breaching Party provides the
                  breaching Party with written notice of such breach; or
                </li>
                <li>
                  either Party may terminate this Agreement, effective
                  immediately upon written notice to the other Party, if the
                  other Party: (A) becomes insolvent or is generally unable to
                  pay, or fails to pay, its debts as they become due; (B) files
                  or has filed against it a petition for voluntary or
                  involuntary bankruptcy or otherwise becomes subject,
                  voluntarily or involuntarily, to any proceeding under any
                  domestic or foreign bankruptcy or insolvency law; (C) makes or
                  seeks to make a general assignment for the benefit of its
                  creditors; or (D) applies for or has appointed a receiver,
                  trustee, custodian, or similar agent appointed by order of any
                  court of competent jurisdiction to take charge of or sell any
                  material portion of its property or business.
                </li>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="underline">
                    Effect of Expiration or Termination.
                  </span>{" "}
                  Upon expiration or earlier termination of this Agreement,
                  Customer shall immediately discontinue use of the Provider IP
                  and, without limiting Customer's obligations under Section 6,
                  Customer shall delete, destroy, or return all copies of the
                  Provider IP and certify in writing to the Provider that the
                  Provider IP has been deleted or destroyed. No expiration or
                  termination will affect Customer's obligation to pay all Fees
                  that may have become due before such expiration or termination
                  or entitle Customer to any refund..
                </li>
                <li>
                  <span className="underline">Survival</span> This Section 11(d)
                  and Sections 1, 5, 6, 7, 8(b), 9, 10, and 12 survive any
                  termination or expiration of this Agreement. No other
                  provisions of this Agreement survive the expiration or earlier
                  termination of this Agreement.
                </li>
              </ul>
              <li className="font-semibold underline">Miscellaneous.</li>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <span className="underline">Entire Agreement</span>This
                  Agreement, together with any other documents incorporated
                  herein by reference and all related Exhibits, constitutes the
                  sole and entire agreement of the Parties with respect to the
                  subject matter of this Agreement and supersedes all prior and
                  contemporaneous understandings, agreements, and
                  representations and warranties, both written and oral, with
                  respect to such subject matter. In the event of any
                  inconsistency between the statements made in the body of this
                  Agreement, the related Exhibits, and any other documents
                  incorporated herein by reference, the following order of
                  precedence governs: (i) first, this Agreement, excluding its
                  Exhibits; (ii) second, the Exhibits to this Agreement as of
                  the Effective Date; and (iii) third, any other documents
                  incorporated herein by reference.
                </li>
                <li>
                  <span className="underline">Notices</span>All notices,
                  requests, consents, claims, demands, waivers, and other
                  communications hereunder (each, a "Notice") must be in writing
                  and addressed to the Parties at the addresses set forth on the
                  first page of this Agreement (or to such other address that
                  may be designated by the Party giving Notice from time to time
                  in accordance with this Section). All Notices must be
                  delivered by personal delivery, nationally recognized
                  overnight courier (with all fees pre-paid), facsimile or email
                  (with confirmation of transmission), or certified or
                  registered mail (in each case, return receipt requested,
                  postage pre-paid). Except as otherwise provided in this
                  Agreement, a Notice is effective only: (i) upon receipt by the
                  receiving Party; and (ii) if the Party giving the Notice has
                  complied with the requirements of this Section.
                </li>
                <li>
                  <span className="underline">Force Majeure.</span>In no event
                  shall Provider be liable to Customer, or be deemed to have
                  breached this Agreement, for any failure or delay in
                  performing its obligations under this Agreement (except for
                  any obligations to make payments), if and to the extent such
                  failure or delay is caused by any circumstances beyond
                  Provider's reasonable control, including but not limited to
                  acts of God, flood, fire, earthquake, explosion, war,
                  terrorism, invasion, riot or other civil unrest, strikes,
                  labor stoppages or slowdowns or other industrial disturbances,
                  or passage of law or any action taken by a governmental or
                  public authority, including imposing an embargo.
                </li>
                <li>
                  <span className="underline">
                    Amendment and Modification; Waiver.
                  </span>
                  No amendment to or modification of this Agreement is effective
                  unless it is in writing and signed by an authorized
                  representative of each Party. No waiver by any Party of any of
                  the provisions hereof will be effective unless explicitly set
                  forth in writing and signed by the Party so waiving. Except as
                  otherwise set forth in this Agreement, (i) no failure to
                  exercise, or delay in exercising, any rights, remedy, power,
                  or privilege arising from this Agreement will operate or be
                  construed as a waiver thereof, and (ii) no single or partial
                  exercise of any right, remedy, power, or privilege hereunder
                  will preclude any other or further exercise thereof or the
                  exercise of any other right, remedy, power, or privilege.
                </li>
                <li>
                  <span className="underline">Severability</span>If any
                  provision of this Agreement is invalid, illegal, or
                  unenforceable in any jurisdiction, such invalidity,
                  illegality, or unenforceability will not affect any other term
                  or provision of this Agreement or invalidate or render
                  unenforceable such term or provision in any other
                  jurisdiction. Upon such determination that any term or other
                  provision is invalid, illegal, or unenforceable, the Parties
                  shall negotiate in good faith to modify this Agreement so as
                  to effect their original intent as closely as possible in a
                  mutually acceptable manner in order that the transactions
                  contemplated hereby be consummated as originally contemplated
                  to the greatest extent possible.
                </li>
                <li>
                  <span className="underline">
                    Governing Law; Submission to Jurisdiction
                  </span>
                  This Agreement is governed by and construed in accordance with
                  the internal laws of the State of Delaware without giving
                  effect to any choice or conflict of law provision or rule that
                  would require or permit the application of the laws of any
                  jurisdiction other than those of the State of Delaware. Any
                  legal suit, action, or proceeding arising out of or related to
                  this Agreement or the licenses granted hereunder will be
                  instituted in the federal courts of the United States or the
                  courts of the State of Delaware in each case located in the
                  city of Dover and County of Kent, and each Party irrevocably
                  submits to the exclusive jurisdiction of such courts in any
                  such suit, action, or proceeding.
                </li>
                <li>
                  <span className="underline">Assignment.</span>Customer may not
                  assign any of its rights or delegate any of its obligations
                  hereunder, in each case whether voluntarily, involuntarily, by
                  operation of law or otherwise, without the prior written
                  consent of Provider. Any purported assignment or delegation in
                  violation of this Section will be null and void. No assignment
                  or delegation will relieve the assigning or delegating Party
                  of any of its obligations hereunder. This Agreement is binding
                  upon and inures to the benefit of the Parties and their
                  respective permitted successors and assigns.{" "}
                </li>
                <li>
                  <span className="underline">Export Regulation.</span>Customer
                  shall comply with all applicable federal laws, regulations,
                  and rules, and complete all required undertakings (including
                  obtaining any necessary export license or other governmental
                  approval), that prohibit or restrict the export or re-export
                  of the Services or any Customer Data outside the US.{" "}
                </li>
                <li>
                  <span className="underline">Equitable Relief.</span>Each Party
                  acknowledges and agrees that a breach or threatened breach by
                  such Party of any of its obligations under Section 6 or, in
                  the case of Customer,{" "}
                  <span className="bg-gray-300">Section 2(c)</span>, would cause
                  the other Party irreparable harm for which monetary damages
                  would not be an adequate remedy and agrees that, in the event
                  of such breach or threatened breach, the other Party will be
                  entitled to equitable relief, including a restraining order,
                  an injunction, specific performance, and any other relief that
                  may be available from any court, without any requirement to
                  post a bond or other security, or to prove actual damages or
                  that monetary damages are not an adequate remedy. Such
                  remedies are not exclusive and are in addition to all other
                  remedies that may be available at law, in equity, or
                  otherwise.{" "}
                </li>
                <li>
                  <span className="underline">Counterparts.</span>This Agreement
                  may be executed in counterparts, each of which is deemed an
                  original, but all of which together are deemed to be one and
                  the same agreement.{" "}
                </li>
              </ul>
            </ul>
          </ul>
          <p>
            IN WITNESS WHEREOF, the Parties hereto have executed this Agreement
            as of the Effective Date below.
          </p>
        </ScrollArea>
      </Modal>
    </div>
  );
}
