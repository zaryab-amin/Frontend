import React, { useState, useEffect, useRef } from "react";
import {
  Modal,
  Text,
  Button,
  Checkbox,
  Loader,
  Group,
  Divider,
} from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { api } from "../../config/api";
import { API_URL } from "../../config";

const SaasAgreementModal = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [checkingUser, setCheckingUser] = useState(true);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [hasAccepted, setHasAccepted] = useState(false);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // Check if user has already accepted the agreement
  useEffect(() => {
    const checkUserAgreementStatus = async () => {
      try {
        setCheckingUser(true);
        const response = await api.get(`${API_URL}/users/current`);
        const userData = response.data;

        if (!userData.hasAcceptedTerms) {
          setShowModal(true);
        }
        setCheckingUser(false);
      } catch (error) {
        console.error("Error checking user agreement status:", error);
        // If we can't verify, assume they need to accept
        setShowModal(true);
        setCheckingUser(false);
      }
    };

    checkUserAgreementStatus();
  }, []);

  // Handle scroll to track when user reaches bottom of agreement
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 30) {
        setHasScrolledToBottom(true);
      }
    }
  };

  // Submit acceptance to server
  const handleAcceptTerms = async () => {
    if (!hasAccepted || !hasScrolledToBottom) return;

    setIsLoading(true);
    try {
      // Call API to update user's terms acceptance status
      await api.post(`${API_URL}/users/accept-terms`, {
        termsAcceptedDate: new Date().toISOString(),
      });

      setShowModal(false);
      notifications.show({
        title: "Agreement Accepted",
        message: "You have successfully accepted the SaaS Agreement.",
        color: "green",
      });
    } catch (error) {
      console.error("Error accepting terms:", error);
      notifications.show({
        title: "Error",
        message: "Failed to accept agreement. Please try again.",
        color: "red",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // If checking user status, return loader
  if (checkingUser) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
        <div className="text-center">
          <Loader size="lg" />
          <Text className="mt-4">Checking account status...</Text>
        </div>
      </div>
    );
  }

  // If modal is not shown, render nothing (or children)
  if (!showModal) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-screen flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <Text size="xl" weight={700} className="text-primaryText">
            Software as a Service Agreement
          </Text>
          <Text size="sm" color="dimmed">
            Please review and accept the agreement to continue using the
            platform
          </Text>
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="p-6 overflow-y-auto flex-grow"
          style={{ maxHeight: "calc(80vh - 200px)" }}
        >
          <div className="prose prose-sm max-w-none">
            <p className="mb-4">
              <b>wAI - Software as a Service Agreement</b>
              <br />
              This Software as a Service Agreement (this "Agreement"), effective
              as of the date of signature below (the "Effective Date"), is by
              and between wAI Management LLC, a Tennessee limited liability
              company (together with its affiliates, wAI LLC and wAI,
              "Provider"), and Customer identified as a signatory, ("Customer").
              Provider and Customer may be referred to herein collectively as
              the "Parties" or individually as a "Party."
            </p>

            <p className="mb-4">
              <b>WHEREAS</b>, Provider provides access to the Services to its
              customers; and
              <br />
              <b>WHEREAS</b>, Customer desires to access the Services, and
              Provider desires to provide Customer access to the Services,
              subject to the terms and conditions of this Agreement.
            </p>

            <p className="mb-4">
              <b>NOW, THEREFORE</b>, in consideration of the mutual covenants,
              terms, and conditions set forth herein, and for other good and
              valuable consideration, the receipt and sufficiency of which are
              hereby acknowledged, the Parties agree as follows:
            </p>

            <h3 className="font-bold mt-6 mb-2">1. Definitions.</h3>
            <p className="ml-4 mb-2">
              (a) "Aggregated Statistics" means data and information related to
              Customer's use of the Services that is used by Provider in an
              aggregate and anonymized manner, including to compile statistical
              and performance information related to the provision and operation
              of the Services.
            </p>
            <p className="ml-4 mb-2">
              (b) "Authorized User" means Customer's employees, consultants,
              contractors, and agents (i) who are authorized by Customer to
              access and use the Services under the rights granted to Customer
              pursuant to this Agreement and (ii) for whom access to the
              Services has been purchased hereunder.
            </p>
            <p className="ml-4 mb-2">
              (c) "Customer Data" means, other than Aggregated Statistics,
              information, data, and other content, in any form or medium, that
              is submitted, posted, or otherwise transmitted by or on behalf of
              Customer or an Authorized User through the Services.
            </p>

            <h3 className="font-bold mt-6 mb-2">2. Access and Use.</h3>
            <p className="ml-4 mb-2">
              (a) Provision of Access. Subject to the terms and conditions of
              this Agreement, Provider hereby grants Customer a non-exclusive,
              non-transferable (except in compliance with Section 12(g)) right
              to access and use the Services during the Term, solely for use by
              Authorized Users in accordance with the terms and conditions
              herein.
            </p>

            <h3 className="font-bold mt-6 mb-2">
              3. Customer Responsibilities.
            </h3>
            <p className="ml-4 mb-2">
              (a) General. Customer is responsible and liable for all uses of
              the Services and Documentation resulting from access provided by
              Customer, directly or indirectly, whether such access or use is
              permitted by or in violation of this Agreement.
            </p>

            {/* Continue with more sections... */}
            <h3 className="font-bold mt-6 mb-2">11. Term and Termination.</h3>
            <p className="ml-4 mb-2">
              (a) Term. The initial term of this Agreement begins on the
              Effective Date and, unless terminated earlier pursuant to this
              Agreement's express provisions, will continue in effect until one
              year from such date (the "Initial Term").
            </p>

            <h3 className="font-bold mt-6 mb-2">12. Miscellaneous.</h3>
            <p className="ml-4 mb-2">
              (a) Entire Agreement. This Agreement, together with any other
              documents incorporated herein by reference and all related
              Exhibits, constitutes the sole and entire agreement of the Parties
              with respect to the subject matter of this Agreement.
            </p>

            {/* Signature section */}
            <div className="mt-10 mb-4 border-t border-gray-300 pt-6">
              <p className="mb-2">
                <b>IN WITNESS WHEREOF</b>, the Parties hereto have executed this
                Agreement as of the Effective Date below.
              </p>

              <div className="mt-6 flex flex-wrap">
                <div className="w-1/2 pr-4">
                  <p>
                    <b>wAI Management LLC</b>
                  </p>
                  <p className="mt-8">By: _______________________________</p>
                  <p className="mt-2">Name: ____________________________</p>
                  <p className="mt-2">Title: _____________________________</p>
                  <p className="mt-2">Date: _____________________________</p>
                </div>
                <div className="w-1/2 pl-4">
                  <p>
                    <b>Customer</b>
                  </p>
                  <p className="mt-8">By: _______________________________</p>
                  <p className="mt-2">Name: ____________________________</p>
                  <p className="mt-2">Title: _____________________________</p>
                  <p className="mt-2">Date: _____________________________</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200">
          {!hasScrolledToBottom && (
            <div className="mb-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 rounded">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm">
                    Please scroll through the entire agreement before accepting.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mb-4">
            <Checkbox
              id="terms-checkbox"
              checked={hasAccepted}
              onChange={(event) => setHasAccepted(event.currentTarget.checked)}
              disabled={!hasScrolledToBottom}
              label="I have read, understood, and agree to the Software as a Service Agreement"
            />
          </div>

          {hasScrolledToBottom && (
            <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4">
              <Text size="sm" color="dimmed">
                Date: {new Date().toLocaleDateString()}
              </Text>

              <Button
                onClick={handleAcceptTerms}
                disabled={!hasAccepted || !hasScrolledToBottom || isLoading}
                loading={isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Accept & Continue
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SaasAgreementModal;
