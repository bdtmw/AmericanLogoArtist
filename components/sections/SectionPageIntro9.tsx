import Link from 'next/link';
import { Tabs, Tab, TabPanel } from '@/components/Tabs';
import Carousel from '@/components/Carousel';
import EnquiryForm from '@/components/EnquiryForm';
import { ContactButton, ChatButton, LightboxLink } from '@/components/SiteProvider';

export default function SectionPageIntro9() {
  return (
    <section className={"section section--page-intro"} data-color={"7"}>
      <div className={"container"}>
        <div className={"row align-items-center"}>
          <div className={"col-md-12"}>
            <div className={"section-intro"}>
              <h3>
                {"Revision Policy"}
              </h3>
              {" We provide revision depending upon the package you selected. Customers can ask us for unlimited free revisions and we will revise their design without any additional charges provided that the design and concept remains the same. Revision Turnaround Time would be 48 hours. "}
              <h3>
                {"Refund Policy / Money Back Guarantee"}
              </h3>
              {" In any event, any deposited funds for a project shall not be subject to refund after delivery if the initial design concepts are approved, or a change is requested unless American Logo Artist™ cancels or terminates your Contract for a reason other than your breach or non-performance. "}
              <h3>
                {"All refund requests will be fulfilled as per the following arrangement:"}
              </h3>
              <ul className={"term_li"}>
                <li>
                  {"You make a request when the initial concepts for a logo are offered. However once you approve or request changes in the initial designs, the refund offer becomes void and refund request will not be entertained."}
                </li>
                <li>
                  {"If request for refund is made before the delivery of initial design concepts, then you would be eligible for Full Refund (less 10% service & processing fee)."}
                </li>
                <li>
                  {"If request for refund is made within 48 hours, you would be eligible for 66% refund (less 10% service & processing fee)."}
                </li>
                <li>
                  {"If request for refund is made between 48- 120 hours of the initial design delivery, you would be eligible 33% refund (less 10% service & processing fee)."}
                </li>
                <li>
                  {"No refund request will be entertained after 120 hours of your initial design delivery, however since we believe in 100% customer satisfaction you`re encouraged to contact us in case of any concern."}
                </li>
                <li>
                  {"No refund request will be entertained if you have not taken any action on your order for 30 days after placing your order. However, if you want to reactivate your design order, you will be charged a certain fee depending on your project."}
                </li>
                <li>
                  {"In case of change of mind on the services, the customer will not be eligible to claim the refund."}
                </li>
                <li>
                  {"No refund requests will be entertained after the final files have been delivered."}
                </li>
                <li>
                  {"For website packages no refund will be entertained once website development has been completed or once the website has been deployed live."}
                </li>
                <li>
                  {"For video animation packages no refund request will be entertained after the designing of the storyboard."}
                </li>
                <li>
                  {"Physical products are non-refundable. Once a physical product (for example printed or merchandise items) has been ordered, no refund will be entertained."}
                </li>
                <li>
                  {"All refund requests should be communicated to the support department. American Logo Artist, based on the violation of your user agreement reserves the right to approve/disapprove your request on an individual case to case basis."}
                </li>
                <li>
                  {"For American Logo Artist / Custom packages, refund will be applicable the same as it is on the single packages."}
                </li>
                <li>
                  {"For example, if you order logo and web design service and approve the logo, you can claim refund for the website service at the time of initial design only."}
                </li>
                <li>
                  {"A refund request will need to have a valid reason which must be qualified against the design brief and customer feedback for revisions. Unless a concept has not been designed according to the brief, a refund will not be given however further revisions will be provided until complete satisfaction"}
                </li>
                <li>
                  {"Money back guarantee is based on that the order is placed in good faith. Where a customer has placed design orders with more than one design agency for the same job with the intention to claim refund, we do not consider it a good faith. In such a case we reserve the right to decline a refund request."}
                </li>
                <li>
                  {"All design jobs require customer feedback before finalizing the design therefore it is only fair that the customer gets involved and provides feedback in order to get the desired results."}
                </li>
                <li>
                  {"100% unique design guarantee entitles you to a re-draw if our designed logo is to be found considerably similar to another logo design that may already exist. Any resemblance to an existing design will be merely a coincidence and American Logo Artist will not accept any responsibility or claim of any compensation in such a case. It is the client's responsibility to get their art work copyrighted."}
                </li>
              </ul>
              <h3>
                {"How to claim your refund"}
              </h3>
              <strong>
                {"To assure your refund request is approved, please make sure you meet the following requirements"}
              </strong>
              <ul className={"term_li"}>
                <li>
                  {"Claim your refund specifying your concern by contacting us via any of the following three modes: "}
                  <ul className={"term_li"}>
                    <li>
                      {"Toll free # (307) 218-3240"}
                    </li>
                    <li>
                      <a href={"mailto: info@americanlogoartist.com"}>
                        <span className={"elementor-icon-list-text"}>
                          {" info@americanlogoartist.com"}
                        </span>
                      </a>
                    </li>
                    <li>
                      {"We will try to resolve your concern by virtue of our revision policy immediately or else will email you a refund request approval from our refund department. After the refund, your design rights would be obtained by American Logo Artist and you would not be able to display any version of the design sent by company. Let us also specify that: "}
                      <ul className={"term_li"}>
                        <li>
                          {"Since the design rights would now be transferred to the company, you agree that you will have no right (direct or indirect) to use any response or other content, work product or media, nor will you have any ownership interest in or to the same."}
                        </li>
                        <li>
                          {"Working in collaboration with the Government Copyright Agencies American Logo Artist would share Copyright Acquisition information for the refunded designs that would restrict the re-use of the designs as original designs in the future. If you have any questions or concerns about our Refund Policy, please contact us by clicking here."}
                          <a href={"mailto: info@americanlogoartist.com"}>
                            {" info@americanlogoartist.com"}
                          </a>
                          {"."}
                        </li>
                      </ul>
                    </li>
                  </ul>
                  <h3>
                    {"Quality Assurance Policy"}
                  </h3>
                  {" In order to provide you the desired satisfaction, our designers don't deviate from the specifications provided by you in the order form. The designs are created after a thorough research which ensures the design quality and uniqueness. "}
                  <h3>
                    {"100% Satisfaction Guarantee"}
                  </h3>
                  {" We rework the ordered design and keep on revising it until you are 100% satisfied (depending upon your package). "}
                  <h3>
                    {"Domain and Hosting"}
                  </h3>
                  {" Domain and hosting will be provided for free with website packages, where applicable. All the email accounts provided with website packages can be configured on third party email soft-wares such as outlook. Each email account will have 10MB of space. If you are not hosting your website with us, we will not provide email accounts. "}
                  <h3>
                    {"Delivery Policy"}
                  </h3>
                  {" All design order files are delivered to My Account as per the date specified on the \"Order Confirmation\". An e-mail is also sent to inform the client about their design order delivery made to their specific account area. All policies pertaining to revision & refund are subject to date and time of design order delivered to client's account area. All design order files are delivered to \"My Account\" as per the date specified on the \"Order Confirmation\". An e-mail is also sent to inform the client about their design order delivery made to their specific account area. All policies pertaining to revision & refund are subject to date and time of design order delivered to client's account area. We deliver all our customized design orders via e-mail within 5 to 7 days of receiving your order. We offer a RUSH DELIVERY service through which you can have your first logo samples within 48 hours by paying just $100 extra! For further assistance, contact us at 24-Hour Customer Support Center. "}
                  <h3>
                    {"Record Maintenance"}
                  </h3>
                  {" We keep a record of your finalized design once we provide you the final files. If you require the final files again in the future we can send them to you at your request. "}
                  <h3>
                    {"Customer Support"}
                  </h3>
                  {" We offer 24-Hour Customer Support to address your queries and questions. You can contact us any time and we guarantee to respond immediately. "}
                  <h3>
                    {"Communication Policy"}
                  </h3>
                  {" YOU agree that American Logo Artist is not liable for any correspondence from email address (es) other than the ones followed by our own domain i.e. \".."}
                  <a href={"https://americanlogoartist.com/terms"}>
                    {"@americanlogoartist.com"}
                  </a>
                  {"\" or/and any toll free number that is not mentioned on our website. American Logo Artist should not be held responsible for any damage(s) caused by such correspondence. We only take responsibility of any communication through email address (es) under our own domain name or/and via toll free number i.e. already mentioned on American Logo Artist Website. "}
                  <h3>
                    {"100% Unique Design Guarantee"}
                  </h3>
                  {" At American Logo Artist we guarantee that all of our customers' logos are made from scratch. This way you will have a logo that is tailor made for your requirements. We guarantee that your logo will be unique and impress your clientele "}
                  <h3>
                    {"On-Hold Projects Clause"}
                  </h3>
                  {" If the client fails to provide a response or communicate for a continuous period of 14 days, the project will be considered as on-hold and marked as closed. In the event that the client wishes to resume the project after it has been closed, a re-activation fee will be applicable. "}
                  <h3>
                    {"Reactivation Fee"}
                  </h3>
                  {" For WordPress projects, the re-activation fee will be $499, plus an additional charge based on the complexity of the project. For Shopify or Custom projects, the re-activation fee will be $999, plus an additional charge based on the complexity of the project."}
                </li>
                <li>
                  {"complexity charge for both types of projects will be determined based on the specific requirements and intricacies involved."}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
