import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Smartphone, Copy, CheckCircle, Upload, FileText, Image, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useLogoUrl } from '../lib/logo';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { service, totalAmount, advanceAmount } = location.state || {};

  const [copiedUPI, setCopiedUPI] = React.useState(false);
  const [utrFile, setUtrFile] = React.useState<File | null>(null);
  const [screenshotFile, setScreenshotFile] = React.useState<File | null>(null);
  const [customerDetails, setCustomerDetails] = React.useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitSuccess, setSubmitSuccess] = React.useState(false);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('7287063643@paytm');
    setCopiedUPI(true);
    setTimeout(() => setCopiedUPI(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'utr' | 'screenshot') => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'utr') {
        setUtrFile(file);
      } else {
        setScreenshotFile(file);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomerDetails({
      ...customerDetails,
      [e.target.name]: e.target.value
    });
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmitPaymentProof = async () => {
    if (!utrFile || !screenshotFile || !customerDetails.name || !customerDetails.email || !customerDetails.phone) {
      alert('Please fill all details and upload both UTR and screenshot files.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert files to base64
      const utrBase64 = await convertFileToBase64(utrFile);
      const screenshotBase64 = await convertFileToBase64(screenshotFile);

      // Initialize EmailJS (you'll need to set up your EmailJS account)
      emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key

      const templateParams = {
        customer_name: customerDetails.name,
        customer_email: customerDetails.email,
        customer_phone: customerDetails.phone,
        service_name: service,
        total_amount: totalAmount,
        advance_amount: advanceAmount,
        utr_filename: utrFile.name,
        screenshot_filename: screenshotFile.name,
        utr_file: utrBase64,
        screenshot_file: screenshotBase64,
        booking_date: new Date().toLocaleDateString(),
        booking_time: new Date().toLocaleTimeString()
      };

      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        templateParams
      );

      setSubmitSuccess(true);
      setIsSubmitting(false);
      
      // Reset form
      setUtrFile(null);
      setScreenshotFile(null);
      setCustomerDetails({ name: '', email: '', phone: '' });
      
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to submit payment proof. Please try again or contact us directly.');
      setIsSubmitting(false);
    }
  };

  const logoUrl = useLogoUrl();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-600 hover:text-amber-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Services</span>
            </button>
            <div className="flex items-center space-x-3">
              <img 
                src={logoUrl}
                alt="Rc Royal Clicks" 
                className="h-10 w-10 rounded-full object-cover border-2 border-amber-400"
                loading="eager"
                decoding="async"
              />
              <div>
                <h1 className="text-lg font-bold text-gray-900">Rc Royal Clicks</h1>
                <p className="text-sm text-amber-600">Secure Payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Booking Summary */}
          <div className="bg-white rounded-xl p-8 shadow-lg h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Service:</span>
                <span className="font-semibold text-gray-900">{service}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-semibold text-gray-900">₹{parseInt(totalAmount).toLocaleString()}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Advance Payment (20%):</span>
                  <span className="text-2xl font-bold text-amber-600">₹{advanceAmount.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Remaining ₹{(parseInt(totalAmount) - advanceAmount).toLocaleString()} to be paid after the shoot
                </p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg">
              <h3 className="font-semibold text-amber-800 mb-2">What's Included:</h3>
              <ul className="text-sm text-amber-700 space-y-1">
                <li>• Professional photography session</li>
                <li>• High-resolution edited images</li>
                <li>• Online gallery for downloads</li>
                <li>• Professional consultation</li>
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Methods</h2>
            
            <div className="space-y-6">
              {/* UPI Payment */}
              <div className="border-2 border-amber-200 rounded-lg p-6 bg-amber-50">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Smartphone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">UPI Payment</h3>
                    <p className="text-sm text-gray-600">Pay using any UPI app</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">UPI ID:</p>
                      <p className="text-lg font-mono font-semibold text-gray-900">7287063643@paytm</p>
                    </div>
                    <button
                      onClick={handleCopyUPI}
                      className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      {copiedUPI ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="text-sm text-gray-600 space-y-2">
                  <p><strong>Steps to pay:</strong></p>
                  <ol className="list-decimal list-inside space-y-1 ml-4">
                    <li>Open your UPI app (PhonePe, Google Pay, Paytm, etc.)</li>
                    <li>Enter the UPI ID: <strong>7287063643@paytm</strong></li>
                    <li>Enter amount: <strong>₹{advanceAmount.toLocaleString()}</strong></li>
                    <li>Add note: <strong>"{service} - Advance Payment"</strong></li>
                    <li>Complete the payment</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">After Payment:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Send payment screenshot to WhatsApp: +91 72870 63643</li>
                <li>• We'll confirm your booking within 2 hours</li>
                <li>• Schedule your shoot date and time</li>
                <li>• Receive booking confirmation via email</li>
              </ul>
            </div>

            <div className="mt-6 text-center">
              <a
                href="https://wa.me/917287063643?text=Hi%20Asmath%20Ali,%20I%20have%20made%20the%20advance%20payment%20for%20my%20photography%20booking.%20Please%20find%20the%20payment%20screenshot%20attached."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center space-x-2"
              >
                <Smartphone className="w-5 h-5" />
                <span>Send Payment Proof via WhatsApp</span>
              </a>
            </div>

            {/* Payment Proof Upload Section */}
            <div className="mt-8 border-t pt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Upload Payment Proof</h3>
              
              {submitSuccess ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-green-800 mb-2">Payment Proof Submitted Successfully!</h4>
                  <p className="text-green-700">
                    Thank you! Your payment proof has been sent to us. We'll confirm your booking within 2 hours.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Customer Details */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={customerDetails.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={customerDetails.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={customerDetails.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>
                  </div>

                  {/* File Uploads */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* UTR Upload */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-amber-400 transition-colors">
                      <div className="text-center">
                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Upload UTR Number</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          Upload a document or image containing your UTR number
                        </p>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.txt"
                          onChange={(e) => handleFileUpload(e, 'utr')}
                          className="hidden"
                          id="utr-upload"
                        />
                        <label
                          htmlFor="utr-upload"
                          className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg cursor-pointer inline-flex items-center space-x-2 transition-colors"
                        >
                          <Upload className="w-5 h-5" />
                          <span>Choose File</span>
                        </label>
                        {utrFile && (
                          <p className="mt-2 text-sm text-green-600">
                            ✓ {utrFile.name}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Screenshot Upload */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-amber-400 transition-colors">
                      <div className="text-center">
                        <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Upload Screenshot</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          Upload payment confirmation screenshot
                        </p>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          onChange={(e) => handleFileUpload(e, 'screenshot')}
                          className="hidden"
                          id="screenshot-upload"
                        />
                        <label
                          htmlFor="screenshot-upload"
                          className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg cursor-pointer inline-flex items-center space-x-2 transition-colors"
                        >
                          <Upload className="w-5 h-5" />
                          <span>Choose File</span>
                        </label>
                        {screenshotFile && (
                          <p className="mt-2 text-sm text-green-600">
                            ✓ {screenshotFile.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="text-center">
                    <button
                      onClick={handleSubmitPaymentProof}
                      disabled={isSubmitting || !utrFile || !screenshotFile || !customerDetails.name || !customerDetails.email || !customerDetails.phone}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold px-8 py-4 rounded-lg transition-colors inline-flex items-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Submit Payment Proof</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center text-sm text-gray-600">
                    <p>After submitting, you'll receive a confirmation email and we'll contact you within 2 hours.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;