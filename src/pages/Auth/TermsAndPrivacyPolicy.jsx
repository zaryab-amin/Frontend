import React from "react";

const TermsAndPrivacy = ({ setIsModalOpen, setIsChecked }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[60vh] overflow-auto custom-scrollbar">
      <h1 className="text-3xl font-bold mb-4">
        Terms of Service and Privacy Policy
      </h1>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Terms of Service:</h2>
        <div>
          <h3 className="font-bold">Introduction:</h3>
          <p>
            These Terms of Service ("Terms") govern your use of our website and
            services ("Service"). By accessing or using the Service, you agree
            to be bound by these Terms. If you disagree with any part of the
            terms, then you may not access the Service.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Use License:</h3>
          <p>
            Permission is granted to temporarily download one copy of the
            materials on our Service for personal, non-commercial transitory
            viewing only.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Disclaimer:</h3>
          <p>
            The materials on our Service are provided on an 'as is' basis. We
            make no warranties, expressed or implied, and hereby disclaim and
            negate all other warranties including, without limitation, implied
            warranties or conditions of merchantability, fitness for a
            particular purpose, or non-infringement of intellectual property.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Limitations:</h3>
          <p>
            In no event shall we or our suppliers be liable for any damages
            (including, without limitation, damages for loss of data or profit,
            or due to business interruption) arising out of the use or inability
            to use the materials on our Service.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Governing Law:</h3>
          <p>
            These Terms shall be governed and construed in accordance with the
            laws of [Your Country], without regard to its conflict of law
            provisions.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Changes:</h3>
          <p>
            We reserve the right, at our sole discretion, to modify or replace
            these Terms at any time. By continuing to access or use our Service
            after those revisions become effective, you agree to be bound by the
            revised terms.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Contact Us:</h3>
          <p>If you have any questions about these Terms, please contact us.</p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Privacy Policy:</h2>
        <div>
          <h3 className="font-bold">Information Collection and Use:</h3>
          <p>
            We collect several different types of information for various
            purposes to provide and improve our Service.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Log Data:</h3>
          <p>
            We may also collect information that your browser sends whenever you
            visit our Service.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Cookies:</h3>
          <p>
            Cookies are files with a small amount of data, which may include an
            anonymous unique identifier.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Security:</h3>
          <p>
            The security of your Personal Information is important to us, but
            remember that no method of transmission over the Internet, or method
            of electronic storage is 100% secure.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Links to Other Sites:</h3>
          <p>
            Our Service may contain links to other sites. If you click on a
            third-party link, you will be directed to that site.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Children's Privacy:</h3>
          <p>Our Service does not address anyone under the age of 13.</p>
        </div>
        <div>
          <h3 className="font-bold">Changes:</h3>
          <p>
            We reserve the right to update or change our Privacy Policy at any
            time.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Contact Us:</h3>
          <p>
            If you have any questions about our Privacy Policy, please contact
            us.
          </p>
        </div>
      </div>
      <div className="flex justify-end px-4">
        <button
          type="button"
          className=" bg-white border-[1px] border-red w-[20%] rounded-md text-red mx-2"
          onClick={() => {
            setIsChecked(false);
            setIsModalOpen(false);
          }}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => {
            setIsChecked(true);
            setIsModalOpen(false);
          }}
          className="bg-violet text-white py-2 px-4 w-[20%] rounded-md hover:bg-blue-700"
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default TermsAndPrivacy;
