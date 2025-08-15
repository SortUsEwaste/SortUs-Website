import React, { useState } from 'react';
import { FaChevronDown as FaChevronDownIcon, FaChevronUp as FaChevronUpIcon } from 'react-icons/fa';
import { BiMessageDetail as BiMessageDetailIcon } from 'react-icons/bi';
import { Link } from 'react-router-dom';

// ✅ Correct TS-safe icon components
const BiMessageDetail = BiMessageDetailIcon as React.FC<React.SVGProps<SVGSVGElement>>;
const FaChevronUp = FaChevronUpIcon as React.FC<React.SVGProps<SVGSVGElement>>;
const FaChevronDown = FaChevronDownIcon as React.FC<React.SVGProps<SVGSVGElement>>;

const faqSections = [
  {
    title: 'General FAQ’s',
    image: '/images/faq1.png',
    questions: [
      {
        question: 'What is SortUs?',
        answer:
          'SortUs is a digital E-waste management platform that enables users to schedule pickups for their electronic waste and earn cash and reward points in return.',
      },
      {
        question: 'How does SortUs work?',
        answer:
          'Customers use the SortUs web to book a pickup. Our team collects the e-waste, verifies it, and sends it to authorized recyclers. Users receive cash and green points, which they can redeem in our marketplace.',
      },
      {
        question: 'Who can use SortUs?',
        answer:
          'SortUs is available to both individuals (B2C) and businesses (B2B), including homes, offices, schools, hospitals, retailers, and service centers.',
      },
    ],
  },
  {
    title: 'Pickup & Collection',
    image: '/images/faq2.png',
    questions: [
      {
        question: 'What items can I give for pickup?',
        answer:
          'You can give laptops, mobile phones, desktops, batteries, TVs, printers, chargers, PCBs, wires, and other electronic devices.',
      },
      {
        question: 'Is pickup free of cost?',
        answer:
          'Yes, pickups are free for standard categories. For bulk or special collections (e.g., large appliances), minimal logistics charges may apply.',
      },
      {
        question: 'How do I schedule a pickup?',
        answer:
          'You can schedule a pickup through our website by selecting your location, item type, and preferred time.',
      },
      {
        question: 'What happens after my e-waste is collected?',
        answer:
          'The items are verified, weighed, and sorted. Usable items may be refurbished; the rest is sent to certified recyclers.',
      },
    ],
  },
  {
    title: 'Reward Points & Payments',
    image: '/images/faq3.png',
    questions: [
      {
        question: 'What are green/reward points?',
        answer:
          'Green points are loyalty points awarded for recycling through SortUs. They can be used to buy sustainable products from our marketplace.',
      },
      {
        question: 'How much cash or points will I get?',
        answer:
          'The value depends on the type, condition, and weight of the item. You’ll receive an estimate before confirming pickup.',
      },
      {
        question: 'Where can I use my green points?',
        answer:
          'You can redeem points in the SortUs app marketplace to purchase eco-friendly, upcycled, or sustainable lifestyle products.',
      },
      {
        question: 'Can I get direct cash instead of points?',
        answer:
          'Yes, we offer both — you can choose to get partial or full payment in cash or as points.',
      },
    ],
  },
  {
    title: 'Marketplace FAQs',
    image: '/images/faq4.png',
    questions: [
      {
        question: 'What products are available in the marketplace?',
        answer:
          'Products include recycled/upcycled items, eco-friendly daily essentials, sustainable electronics, and green home goods.',
      },
      {
        question: 'Are the products eco-certified?',
        answer:
          'Yes, we onboard vendors with a sustainability commitment and products that meet our green criteria.',
      },
    ],
  },
  {
    title: 'Business & Compliance',
    image: '/images/faq5.png',
    questions: [
      {
        question: 'Do you provide e-waste compliance certificates for businesses?',
        answer:
          'Yes, B2B clients receive proper documentation and disposal certificates compliant with EPR and CPCB norms.',
      },
      {
        question: 'Can corporates use this for their CSR programs?',
        answer:
          'Absolutely. We support CSR tie-ups and offer impact reports, traceability, and community drives.',
      },
    ],
  },
  {
    title: 'Tech & Security',
    image: '/images/faq6.png',
    questions: [
      {
        question: 'Is my data safe on SortUs?',
        answer:
          'Yes, we follow strict data privacy standards. Any data from electronics (e.g., phones, laptops) is wiped before recycling.',
      },
      {
        question: 'How do you ensure responsible recycling?',
        answer:
          'We only work with certified recyclers and track the recycling process through blockchain-enabled traceability.',
      },
    ],
  },
  {
    title: 'Support & Feedback',
    image: '/images/faq7.png',
    questions: [
      {
        question: 'How can I contact customer support?',
        answer:
          'You can reach us via in-app chat, email support, or phone helpline during working hours.',
      },
      {
        question: 'What if my pickup is delayed?',
        answer:
          'We notify users of any delays and offer rescheduling options at their convenience.',
      },
      {
        question: 'Can I cancel or reschedule a pickup?',
        answer:
          'Yes, pickups can be canceled or rescheduled directly from the app at no extra cost (if done in advance).',
      },
    ],
  },
];

const FaqPage: React.FC = () => {
  const [openIndexes, setOpenIndexes] = useState<{ [key: string]: number | null }>({});

  const toggleAnswer = (sectionIndex: number, questionIndex: number) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [sectionIndex]: prev[sectionIndex] === questionIndex ? null : questionIndex,
    }));
  };

  return (
    <div className="min-h-screen bg-[#e6f4ea] py-6 font-sans w-full">
      {/* Back button */}
      <div className="mb-2 px-6">
        <Link
          to="/"
          className="text-white text-xs px-4 py-1 rounded bg-green-700 hover:bg-green-800"
        >
          ← BACK TO HOME
        </Link>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-extrabold text-center text-black mb-8 px-6">
        FAQ
      </h1>

      {/* Sections */}
      <div className="flex flex-col gap-10 px-6 w-full">
        {faqSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="w-full">
            <h2 className="text-lg font-bold mb-2">{section.title}</h2>
            <div className="bg-white shadow rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-6 w-full">
              {/* Left: Questions */}
              <div className="w-full md:w-3/4 flex flex-col gap-4">
                {section.questions.map((q, qIndex) => {
                  const isOpen = openIndexes[sectionIndex] === qIndex;
                  return (
                    <div key={qIndex} className="text-sm text-black">
                      <div
                        className="flex justify-between items-center border-b-2 border-green-600 pb-1 cursor-pointer"
                        onClick={() => toggleAnswer(sectionIndex, qIndex)}
                      >
                        <div className="flex items-center gap-2">
                          <BiMessageDetail className="text-green-600" />
                          <span>{q.question}</span>
                        </div>
                        {isOpen ? (
                          <FaChevronUp className="text-gray-500 text-xs" />
                        ) : (
                          <FaChevronDown className="text-gray-500 text-xs" />
                        )}
                      </div>
                      {isOpen && (
                        <p className="text-gray-700 mt-2 ml-6 border-l-2 border-green-600 pl-3">
                          {q.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right: Image */}
              <div className="w-full md:w-1/4 flex justify-center md:justify-end">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-[200px] h-[200px] object-contain"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FaqPage;
