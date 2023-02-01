import { useEffect } from "react";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Link } from "@components";
import { AppContext } from "@context";

const PrivacyPolicy = () => {
  const location = useLocation();
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  useEffect(() => {
    return () => {
      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  return (
    <div className="background-other">
      <Helmet>
        <title>Privacy policy</title>
      </Helmet>

      <div className="c-wrap-2">
        <Box
          component="h1"
          className="c-font-32-38 c-sm-font-48-56 c-font-color"
          sx={{ mb: { xs: 3, sm: 4 }, mt: { xs: 3, sm: 5 }, fontWeight: 700 }}
        >
          <Trans>Privacy Policy</Trans>
        </Box>

        <Box
          component="p"
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Trans>
            Herein is provided the privacy policy of AlphaGuilty (owner and
            operator of
          </Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>
          ) <Trans>This Privacy Policy describes how</Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>{" "}
          <Trans>
            will manage end user’s personal information which we collect as a
            result of your use of
          </Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>
          , <Trans>your use of our websites located at</Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            https://alphaguilty.io
          </Link>{" "}
          <Trans>
            and any pages or websites under the &#39;AlphaGuilty&#39; brand
            including any tablet or mobile phone applications that are owned
            and/or operated by us or whenever we otherwise deal with you.
            AlphaGuilty is committed to ensuring that the personal information
            we collect about you is protected and is used, stored and disclosed
            in accordance with the Privacy Act and this Privacy Policy.
          </Trans>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Website Use</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              In using the website, you agree to be bound by the terms of this
              Privacy Policy.
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              may review the Privacy Policy periodically and reserves the right
              to change the Privacy Policy at any time at its discretion by
              posting such changes on the website. Changes will be effective
              immediately when posted on the website. The end users’ continued
              use of the website following posting will constitute your
              acceptance of those changes.
            </Trans>
          </Box>

          <p>
            <Trans>
              This Privacy Policy will not apply to websites which are linked to
              the website and over which
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>has no control.</Trans>
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Personal Information</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Trans>The kinds of Personal Information that</Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>may collect from you are:</Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>Name</Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>Email address</Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>Personally submitted preferences</Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>Location data</Trans>
          </Box>

          <p>
            <Trans>IP address</Trans>
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Collection Purposes</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              will collect your Personal Information only by lawful and fair
              means and not in an intrusive way to operate its Service, and to
              provide you with the following information:
            </Trans>
          </Box>

          <Box component="ul" sx={{ pl: 3.25 }}>
            <Box component="li" sx={{ mb: 1 }}>
              <Trans>If you wish to subscribe to</Trans>{" "}
              <Link
                href="https://alphaguilty.io/"
                target="_blank"
                rel="noreferrer"
                underline="hover"
              >
                alphaguilty.io
              </Link>
              &#39;s{" "}
              <Trans>
                weekly newsletter or other marketing communications.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>To update you on technical progress of AlphaGuilty.</Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>To provide services to you as a User.</Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>
                To identify you as a User for security purposes and to comply
                with our legal obligations.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>To maintain your User account.</Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>
                To upgrade and enhance your experience within the website or
                over the telephone, or to tailor or develop information,
                services or products to suit your needs which may include market
                research and conducting promotions.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>
                To tell you about our products or services that we think may be
                of interest to you by communicating with you via email, SMS or
                telephone.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>
                To create aggregate data about Users through demographic
                profiling, statistical analysis of the database to provide to
                potential and existing AlphaGuilty holders, and to allow for
                more efficient operation of alphaguilty.io’s business.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>
                To comply with alphaguilty.io’s legal and statutory obligations.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>For taking appropriate action if</Trans>{" "}
              <Link
                href="https://alphaguilty.io/"
                target="_blank"
                rel="noreferrer"
                underline="hover"
              >
                alphaguilty.io
              </Link>{" "}
              <Trans>
                has reason to suspect that unlawful activity or misconduct of a
                serious nature has been, is being or may be engaged in that
                relates to our functions and activities.
              </Trans>
            </Box>

            <Box component="li" sx={{ mb: 1 }}>
              <Trans>To establish, exercise or defend any legal claims.</Trans>
            </Box>

            <li>
              <Trans>Manage job applications.</Trans>
            </li>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              You may choose to deal with us on an anonymous basis or to use a
              pseudonym unless it is not practicable for us to deal with
              individuals who we cannot identify or we are required by law to
              only deal with identified individuals. Also, if you do not provide
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              with the Personal Information we request, we may be unable to
              process your request to become a User, provide you with our
              services or respond to your enquiry or complaint. Examples of
              Personal Information that may be collected by
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              include your name, email address, telephone numbers, your date of
              birth, other verification information such as your Service usage
              activities. By becoming a User or otherwise choosing to provide
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>with Personal Information you consent to</Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              collecting, using and disclosing your Personal Information for the
              above purposes.
            </Trans>
          </Box>

          <p>
            <Trans>
              We use Hotjar in order to better understand our users &#39;needs
              and to optimize this service and experience. Hotjar is a
              technology service that helps us better understand our users&#39;
              experience (eg how much time they spend on which pages, which
              links they choose to click, what users do and don&#39;t like,
              etc.) and this enables us to build and maintain our service with
              user feedback. Hotjar uses cookies and other technologies to
              collect data on our users&#39; behavior and their devices. This
              includes a device&#39;s IP address (processed during your session
              and stored in a de-identified form), device screen size, device
              type (unique device identifiers), browser information, geographic
              location (country only), and the preferred language used to
              display our website. Hotjar stores this information on our behalf
              in a pseudonymized user profile.Hotjar is contractually forbidden
              to sell any of the data collected on our behalf. For further
              details, please see the &#39;about Hotjar&#39; section of
            </Trans>{" "}
            <Link
              href="https://help.hotjar.com/hc/en-us/categories/115001323967-About-Hotjar"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              <>
                Hotjar&#39;s <Trans>support site</Trans>
              </>
            </Link>
            .
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Direct Marketing and Opting Out</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              Occasionally we may use your Personal Information to inform you
              about
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>
            &#39;s{" "}
            <Trans>
              products or services or about promotional activities which
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              believes may be of interest or of benefit to you. We may do this
              via email, SMS, telephone or mail. If you no longer wish to
              receive marketing or promotional material from
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              at all or in any particular form, you may contact us at any time
              by email to
            </Trans>{" "}
            <Link
              href="mailto:support@alphaguilty.io"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              support@alphaguilty.io
            </Link>{" "}
            <Trans>
              with your request with which we will comply as soon as is
              practical.
            </Trans>
          </Box>

          <p>
            <Trans>
              From time to time we may contact you in relation to the management
              and administration of your
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              account. These communications can be via any of the modes of
              contact recorded when registering as a User. Such communication
              does not affect your opt-in or opt-out status for direct marketing
              communications.
            </Trans>
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Management of your Personal Information</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              will take all reasonable steps to ensure that the Personal
              Information which it collects, uses or discloses is correct and is
              stored in a secure environment which is accessed only by
              authorised persons.
            </Trans>
          </Box>

          <p>
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              will destroy or permanently de-identify the Personal Information
              we hold when it is no longer required for any purpose permitted
              under the APPs including our legal or operational obligations.
            </Trans>
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Security of Personal Information</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              You acknowledge that no data transmission over the Internet is
              totally secure. Accordingly,
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              does not warrant the security of any information which you
              transmit to it. Any information which you transmit to
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>is transmitted at your own risk. However, once</Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>receives your transmission,</Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              will take reasonable steps to protect your Personal Information
              from misuse, loss and unauthorised access, modification and
              disclosure including by using password protected systems and
              databases and Secure Socket Layer (SSL) technology.
            </Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            ’s{" "}
            <Trans>
              employees, agents and contractors are required to maintain the
              confidentiality of Users’ Personal Information and trading
              behaviour.
            </Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              Information posted on bulletin boards or communicated within a
              social media environment (for example, Facebook, Twitter, Chat
              Rooms) becomes public information.
            </Trans>{" "}
            <Link
              href="https://alphaguilty.io/"
              target="_blank"
              rel="noreferrer"
              underline="hover"
            >
              alphaguilty.io
            </Link>{" "}
            <Trans>
              cannot guarantee the security of this type of disclosed
              information.
            </Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              We take seriously the responsibility to exclude children from
              access to our services. We will not accept their information for
              the purposes of accessing or using the Service. It is however,
              ultimately the responsibility of parents or guardians to monitor
              their children’s Internet activities including where appropriate
              by using Internet screening software.
            </Trans>
          </Box>

          <Box component="p" sx={{ mb: 1 }}>
            <Trans>
              Remember to always log out of your account when you have completed
              your time on the website. This is particularly important if you
              share a computer with another person. You are responsible for the
              security of and access to your own computer, mobile device or any
              other handset used to access the website.
            </Trans>
          </Box>

          <p>
            <Trans>
              Ultimately, you are solely responsible for maintaining the secrecy
              of your username, password and any account information. Please be
              careful whenever using the Internet and our website.
            </Trans>
          </p>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Access to Personal Information</Trans>
        </Box>

        <Box
          component="p"
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Trans>You may access the Personal Information collected by</Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>{" "}
          <Trans>by contacting us at</Trans>{" "}
          <Link
            href="mailto:support@alphaguilty.io"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            support@alphaguilty.io
          </Link>
          .{" "}
          <Trans>
            We will give you access to your Personal Information in the manner
            requested if that is possible and within a reasonable period. If we
            refuse your request or cannot give you access in the manner you have
            requested, we will do what we can to meet your requirements by other
            means. We may not be required to give you access to your Personal
            Information in certain circumstances which are set out in the APPs
            including where it may have an unreasonable impact on other
            individual&#39;s privacy. If we refuse access for such reasons, we
            will advise you in writing of the refusal and our reasons and the
            complaint mechanisms available to you.
          </Trans>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Use of Website</Trans>
        </Box>

        <Box
          component="p"
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Trans>By using this website, you agree to</Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>{" "}
          <Trans>
            collecting and processing your Personal Information on the basis
            explained in this Privacy Policy.
          </Trans>
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Contact Details</Trans>
        </Box>

        <Box
          component="p"
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          sx={{ mb: 4 }}
        >
          <Trans>
            If you have any queries, requests for access or correction or
            complaints relating to the handling of your personal information,
            please contact us by email
          </Trans>{" "}
          <Link
            href="mailto:support@alphaguilty.io"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            support@alphaguilty.io
          </Link>
          .
        </Box>

        <Box
          component="h2"
          className="c-font-20-24 c-sm-font-20-28 c-font-color"
          sx={{ mb: 1.25, fontWeight: 700 }}
        >
          <Trans>Updates to this Privacy Policy</Trans>
        </Box>

        <Box
          className="c-font-14-19 c-sm-font-16-22 c-font-color"
          component="p"
          mb={5}
        >
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>{" "}
          <Trans>
            may review, change and update this Privacy Policy to reflect our
            current practices and obligations. We will publish our current
            Privacy Policy on our website at
          </Trans>{" "}
          <Link
            href="https://alphaguilty.io/"
            target="_blank"
            rel="noreferrer"
            underline="hover"
          >
            alphaguilty.io
          </Link>{" "}
          <Trans>
            and the changes will take effect at the time of publishing. You
            should review this privacy policy regularly and remain familiar with
            its terms.
          </Trans>
        </Box>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
