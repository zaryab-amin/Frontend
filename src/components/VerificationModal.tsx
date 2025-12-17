import { Modal, Button, Text, ScrollArea, LoadingOverlay } from "@mantine/core";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import { useState } from "react";
import usePostAPI from "../hooks/usePost";
import { API_URL } from "../config";
import { notifications } from "@mantine/notifications";

interface VerificationModalProps {
  opened: boolean;
  onClose: () => void;
  onAccept: () => void;
}

interface AcceptAgreementPayload {
  hasAcceptedSaasAgreement: boolean;
  termsAcceptDate: string;
}

const payload: AcceptAgreementPayload = {
  hasAcceptedSaasAgreement: true,
  termsAcceptDate: new Date().toISOString(),
};

const VerificationModal: React.FC<VerificationModalProps> = ({
  opened,
  onClose,
  onAccept,
}) => {
  const setVerified = useAuthStore((state) => state.setVerified);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    mutate: acceptAgreement,
    isLoading,
    isError,
    error,
  } = usePostAPI(`${API_URL}/auth/saas`);

  const handleAccept = () => {
    setIsSubmitting(true);

    const payload = {
      hasAcceptedSaasAgreement: true,
      termsAcceptDate: new Date().toISOString(),
    };

    console.log("Payload before sending:", payload);

    console.log("termsAcceptDate:", payload.termsAcceptDate); // Log the value

    acceptAgreement(payload, {
      onSuccess: () => {
        notifications.show({
          title: "Agreement Accepted",
          message: "Thank you for accepting our terms",
          color: "green",
        });
        setVerified(true);
        onAccept();
        onClose();
      },
      onError: (error: Error) => {
        notifications.show({
          title: "Acceptance Failed",
          message: error.message,
          color: "red",
        });
      },
      onSettled: () => {
        setIsSubmitting(false);
      },
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      closeOnClickOutside={false}
      title="Please accept sales agreement"
      size="auto"
      styles={{
        root: {
          backgroundColor: "#1e1e1e",
        },
        inner: {
          backgroundColor: "#1e1e1e",
          borderRadius: "8px",
        },
        header: {
          backgroundColor: "#1A1A1B",
          color: "#fff",
          borderBottom: "1px solid #9ca3af",
          padding: "10px 20px",
          position: "sticky",
          top: 0,
          zIndex: 2,
        },
        title: {
          color: "#fff",
          fontWeight: 600,
          whiteSpace: "normal",
          wordBreak: "break-word",
        },
        body: {
          backgroundColor: "#1A1A1B", // ✅ dark body
          color: "#fff",
          padding: "20px",
          minHeight: "100%", // ✅ make body fill content area
        },
        content: {
          backgroundColor: "#1A1A1B", // ✅ dark content
          padding: 0,
          width: "90vw",
          height: "90vh",
          maxWidth: "1100px",
          maxHeight: "90vh",
          overflowY: "auto",
        },
      }}
    >
      <div style={{ position: "relative" }}>
        <LoadingOverlay visible={isSubmitting || isLoading} overlayBlur={2} />
        <ScrollArea style={{ height: "100%" }}>
          <ul
            style={{
              whiteSpace: "pre-line",
              padding: "15px",
              margin: 0,
            }}
          >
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
                  <span className="bg-gray-500">Section 12(g)</span>) right to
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
                  <span className="bg-gray-500">Section 12(g)</span>) license to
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
                  <span className="bg-gray-500">Section 5(a)(iii)</span> (any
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
                  <span className="bg-gray-500">Exhibit A.</span> If Customer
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
                  <span className="bg-gray-500">("Fees")</span> as set forth in{" "}
                  <span className="bg-gray-500">Exhibit A</span> without offset
                  or deduction. Customer shall make all payments hereunder in US
                  dollars on or before the due date set forth in{" "}
                  <span className="bg-gray-500">Exhibit A.</span>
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
                  <span className="bg-gray-500">SECTION 8(a)</span>, THE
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
                  <span className="bg-gray-500 font-semibold">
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
                  <span className="bg-gray-500">Section 2(c)</span>, would cause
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

          <div className="mt-5">
            <Text className="font-semibold text-center">Exhibit a</Text>
            <p>
              Capitalized terms used but not defined in Exhibit A have the
              meaning given to those terms in the Agreement
            </p>
            <ul className="space-y-4 list-disc pl-5">
              <li className="font-semibold">DESCRIPTION OF SERVICES: </li>
              <ul className="space-y-4 list-disc pl-5">
                <li className=""> Individual Learner Account</li>
                <p className="font-semibold text-sm">Features:</p>
                <ul className="space-y-4 list-disc pl-5">
                  <li>
                    Access to all free courses created by Provider and available
                    on wAI
                  </li>
                  <li>View real-time course progress</li>
                  <li>View real-time quiz progress</li>
                  <li>
                    Buy paid courses and upon completion a certificate is issued
                  </li>
                </ul>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li className=""> Business Freemium Account</li>
                <p className="font-semibold text-sm">Features:</p>
                <ul className="space-y-4 list-disc pl-5">
                  <li>
                    Access to all free courses created by Provider and available
                    on wAI
                  </li>
                  <li>View real-time course progress</li>
                  <li>View real-time quiz progress</li>
                  <li>
                    Buy paid courses and upon completion a certificate is issued
                  </li>
                  <li>
                    Get 3 users for free up to a month (After a month, the
                    subscription needs to be upgraded to Business Premium)
                  </li>
                </ul>
              </ul>

              <ul className="space-y-4 list-disc pl-5">
                <li className=""> Business Premium Account </li>
                <p className="font-semibold text-sm">Features:</p>
                <ul className="space-y-4 list-disc pl-5">
                  <li>
                    Access to all free courses created by Provider and available
                    on wAI
                  </li>
                  <li>View real-time course progress</li>
                  <li>View real-time quiz progress</li>
                  <li>Customer creates and publishes its specific courses</li>
                  <li>Customer creates and publishes courses on wAI</li>
                  <li>Earning Dashboard</li>
                  <li>
                    Buy paid courses and upon completion a certificate is issued
                  </li>
                </ul>
              </ul>
            </ul>
            <ul className="space-y-4 list-disc pl-5">
              <li className="font-semibold">Fees: </li>
              <ul className="space-y-4 list-disc pl-5">
                <li className="">Fees and Subscription Period</li>
                <p className="pl-3">
                  The fees applicable are as specified at the time of purchase.
                  The available subscription periods are monthly or annually
                </p>
                <div className="pt-5 pl-3">
                  <p>
                    The customer’s chosen subscription period will commence upon
                    successful payment and will continue for the selected
                    duration.
                  </p>
                  <p>
                    Details regarding the specific fees associated with
                    Customer’s selected subscription plan and the length of the
                    corresponding subscription period are available within
                    Customer’s account settings or as otherwise communicated
                    during the subscription process. Customer agrees to pay the
                    fees for the subscription period selected by Customer.
                  </p>
                </div>

                <li className="">Payment Requirements</li>
                <div className="pl-3">
                  <p>
                    Subscription fees are payable in advance for the applicable
                    subscription period (monthly or annually) as specified
                    during the subscription purchase. By subscribing to the
                    Services, Customer agrees to pay the fees outlined at the
                    time of purchase.
                  </p>
                  <p>
                    <span className="font-semibold">Invoicing:</span> For
                    Customers on invoicing terms, payment is due within 10 days
                    from the invoice date. Invoices will be sent to the billing
                    contact information provided during the subscription setup.
                  </p>
                  <p>
                    <span className="font-semibold">
                      Renewal Fee Notification:
                    </span>{" "}
                    For automatically renewing subscriptions, Customer will
                    receive a notification of the upcoming renewal and the
                    associated fee at least 10 days prior to the renewal date.
                    This notification will be sent to the primary email address
                    on file.
                  </p>
                  <p>
                    <span className="font-semibold">
                      Renewal Fee Increase Limitations:
                    </span>{" "}
                    While Provider reserves the right to adjust subscription
                    fees, any increase to Customer’s renewal fee will not exceed
                    20% of the then-current fee for the immediately preceding
                    subscription period. Customer will be notified of any such
                    increase as part of the renewal notification process
                    outlined above. Customer’s continued use of the Services
                    after the renewal date constitutes Customer’s agreement to
                    the renewal fee. Customer may cancel its subscription prior
                    to the renewal date to avoid incurring the renewal fee.
                  </p>
                </div>
              </ul>
            </ul>

            <ul className="space-y-4 list-disc pl-5">
              <li className="font-semibold">THIRD-PARTY PRODUCTS</li>
              <p>Stripe for payment</p>
              <p>AWS</p>
            </ul>
          </div>

          <div className="mt-5">
            <Text className="font-semibold text-center">EXHIBIT B</Text>
            <p className="text-center font-semibold">wAI support coverage</p>
            <ul className="space-y-4 list-disc">
              <p className="font-semibold pt-5">
                Support is available during the following hours:{" "}
              </p>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  Standard Support: Monday to Friday, 9:00 AM – 5:00 PM CST
                </li>
              </ul>

              <p className="font-semibold pt-5">Support can be accessed via:</p>
              <ul className="space-y-4 list-disc pl-10">
                <li>Email: info@prescientassurance.com</li>
              </ul>

              <p className="pt-5">
                <span className="font-semibold">Response Time:</span> 24 Hours
              </p>

              <p className="font-semibold pt-5">Included Support Services:</p>
              <ul className="space-y-4 list-disc pl-10">
                <li>Incident and issue resolution</li>
                <li>Platform usage assistance</li>
                <li>Basic configuration and navigation help</li>
                <li>Product bug reporting and tracking</li>
                <li>Access to knowledge base and FAQs</li>
              </ul>

              <p className="font-semibold text-sm">Exclusions:</p>
              <p className="font-semibold pt-5">This SLA does not cover:</p>
              <ul className="space-y-4 list-disc pl-10">
                <li>Custom feature requests or development</li>
                <li>Third-party integration issues not managed by wAI</li>
                <li>Issues caused by user configuration or misuse</li>
                <li>Out-of-scope consulting or training services</li>
                <li>Access to knowledge base and FAQs</li>
              </ul>

              <p className="font-semibold pt-10">Customer Responsibilities:</p>
              <ul className="space-y-4 list-disc pl-10">
                <li>
                  Provide detailed descriptions of issues when raising a support
                  request
                </li>
                <li>
                  Assign a primary point of contact for issue communication
                </li>
                <li>Ensure stable internet and browser compatibility</li>
              </ul>

              <p className="font-semibold">SLA Review & Updates</p>
              <p>
                This SLA is reviewed on a need basis or upon significant service
                changes. Updates will be communicated at least 30 days in
                advance.
              </p>
            </ul>
          </div>
          <div>
            <Button
              className="!bg-[var(--primaryBlue)]"
              fullWidth
              onClick={handleAccept}
            >
              Accept & Continue
            </Button>
          </div>
        </ScrollArea>
      </div>
    </Modal>
  );
};

export default VerificationModal;
