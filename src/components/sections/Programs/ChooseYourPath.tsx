import Button from '@/components/ui/Button';
import RotateOnView from '@/components/ui/RotateOnView';
import LivePrice from '@/components/ui/LivePrice';
import { PROGRAMS_LINKS } from '@/static/links';
import { GUIDED_BREAKTHROUGH, PROTOCOL_ESSENTIALS, VIP_IMMERSION } from '@/utils/constants';
import { Flex } from 'antd';
import Image from 'next/image';
import React from 'react';

const {
  SELF_GUIDED_LINK,
  BREAKTHROUGH_LINK,
  VIP_LINK,
  PROTOCOL_ESSENTIALS_LINK,
  PROTOCOL_BREAKTHROUGH_LINK,
  PROTOCOL_VIP_LINK,
} = PROGRAMS_LINKS;

const tiers = [
  {
    title: 'The Essentials',
    productId: PROTOCOL_ESSENTIALS,
    popular: false,
    features: [
      'Code-Level Transformation',
      '12-Module Video Sequence',
      'Written Assignments (Curator Reviewed)',
      '90-Day Circle Access + 2 Group Zooms + 3 Monthly Q&As',
      '3 Custom Reports: Personal Energy Map, Hidden Desires, Compatibility',
      '-',
      'Basic Couple Dynamics Report',
      'His Hidden Desires Only',
      '-',
      '-',
      'Group Q&A Format',
      '-',
      'Audience Access (Hot Seat Available)',
      '-',
    ],
    link: PROTOCOL_ESSENTIALS_LINK,
  },
  {
    title: 'Guided Breakthrough',
    productId: GUIDED_BREAKTHROUGH,
    popular: true,
    features: [
      'Transformation + Deeper Diagnostics',
      'Same as Essentials',
      'Same as Essentials (Lily Reviewed)',
      'Same as Essentials',
      'Same as Essentials',
      'Full Numerology Code Analysis (PDF)',
      'Extended Compatibility Blueprint (Full Relationship Manual)',
      'Same as Essentials',
      '1 x 90-Min Private Session',
      '-',
      'Same as Essentials',
      'Optional (as analysis subject)',
      'Hot Seat Priority',
      'Relationship Roadmap (Session-Based)',
    ],
    link: PROTOCOL_BREAKTHROUGH_LINK,
  },
  {
    title: 'VIP Immersion',
    productId: VIP_IMMERSION,
    popular: false,
    features: [
      'Deepest Access / 360° Intervention',
      'Same as Essentials',
      'Same as Essentials (Lily Reviewed)',
      'Same as Essentials',
      'Same as Essentials',
      'Same as Guided',
      'Same as Guided',
      'Full Partner Audit (Complete Personal Code + Behavioral Manual)',
      '4 x Total: 90min + (3) 60min',
      'Private Voxer/WhatsApp (60 days)',
      'Priority (< 24hrs weekdays)',
      'Yes (Joint Sessions Available)',
      'Private Analysis Included',
      'Step-by-Step Strategic Plan (Written + Session-Based)',
    ],
    link: PROTOCOL_VIP_LINK,
  },
];

const tiers_titles = [
  'Objective',
  'The Methodology',
  'Workbook & Integration',
  'Community Support',
  'Personalized Reports',
  'Advanced Personal Decoding',
  'Compatibility Analysis',
  'Partner Decoding',
  '1:1 Strategy',
  'Private Messaging',
  'Response Time',
  'Partner Inclusion',
  'Live Case Review',
  'Custom Action Plan',
];

type CardSize = 'lg' | 'xl' | 'md';

interface ICard {
  id: number;
  size: CardSize;
  title: string;
  description: string;
  listTitle: string;
  list: string[];
  link: {
    href: string;
    label: string;
  };
  for?: string;
}

const CARDS: ICard[] = [
  {
    id: 1,
    size: 'lg',
    title: 'SELF-GUIDED TRANSFORMATION',
    description: 'For the woman ready to do the work on her own timeline.',
    listTitle: 'What You Get:',
    list: [
      'The complete 12-module video curriculum (90-day access)',
      'The Relationship Protocol Workbook (downloadable)',
      'Bonus: Your Personal Leelu Method Breakdown PDF',
    ],
    link: SELF_GUIDED_LINK,
    for: `You're not in crisis—you're in clarity mode. You've done enough therapy, coaching, or self-work to know what you need to shift; you just need the specific system to do it. You're comfortable working independently, you trust your own discipline, and you'd rather move at your own pace than wait for scheduled calls. You need the blueprint, not a guide holding your hand through it.`,
  },
  {
    id: 2,
    size: 'xl',
    title: 'GUIDED BREAKTHROUGH ⭐ (Most Popular)',
    description: 'For the woman who wants personalized insight and direct support.',
    listTitle: 'Everything in Self-Guided, PLUS:',
    list: [
      `Written Compatibility Analysis: Lily personally reviews your numerological code against your partner's — identifying friction points, communication blind spots, and your hidden compatibility levers (delivered within 5 business days)`,
      `Private Strategy Session (90 Minutes): A deep-dive diagnostic call where Lily applies the system to your specific situation, helps you understand the root pattern, and scripts your next moves`,
    ],
    link: BREAKTHROUGH_LINK,
    for: `You're at a crossroads and need clarity now. You want the system—but you also want Lily in your corner, showing you exactly how to apply it to your relationship.`,
  },
  {
    id: 3,
    size: 'md',
    title: 'VIP IMMERSION',
    description: 'For the woman who needs deep, ongoing support through the transformation.',
    listTitle: 'Everything in Guided Breakthrough, PLUS:',
    list: [
      'Three additional 1:1 sessions (60 minutes each) — spaced strategically across 90 days for real-time course corrections as you implement',
      `Voxer/WhatsApp access to Lily for 60 days (text/voice, 24-hour response time weekdays)`,
      'Priority review of all materials, assignments, and personal situations as they arise',
      `Custom Relationship Action Plan — a written strategic roadmap based on your unique code, crisis point, and desired outcome`,
      `Partner Profile Add-On: If your partner is willing, Lily will include him in one joint session to accelerate alignment`,
    ],
    link: VIP_LINK,
  },
];

const Card = ({ size, title, description, listTitle, list, link, id, for: forText }: ICard) => {
  const sizeClasses = {
    md: {
      list: 'gap-4',
    },
    lg: { list: '' },
    xl: {
      list: 'gap-4 mb-[46px]',
    },
  };

  const { list: listClass } = sizeClasses[size];

  const cardSizeClasses = size === 'xl' ? 'lg:-mt-[38px]' : '';

  return (
    <article
      className={`relative w-full rounded-[20px]  bg-brand-white px-6 md:px-7 pt-[89px] pb-[48px] flex flex-col ${cardSizeClasses}`}
    >
      <h5 className='block 2xl:hidden text-[72px]/[71px] absolute top-0 left-[50%] -translate-x-[50%] -translate-y-[50%] text-brand-primary font-canela font-light'>
        {id}.
      </h5>
      <h3 className='text-center font-canela font-normal text-brand-black text-[32px]/[120%] lg:text-[22px]/[120%] xl:text-[28px]/[120%] 2xl:text-[32px]/[120%]'>{title}</h3>

      <p className='mt-3 text-center font-normal font-lato text-[#5A5757] text-body leading-[18px] mx-auto'>
        {description}
      </p>

      <div className='mt-6 space-y-[48px] mb-6'>
        <div className='pl-5'>
          <p className='font-lato font-bold text-brand-black text-[18px] mb-3'>{listTitle}</p>

          <ul className={`${listClass} flex flex-col pl-5 gap-6`}>
            {list.map((item, index) => (
              <li key={index} className='font-lato list-disc text-brand-gray text-[15px]/[24px]'>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {forText && (
          <div className='font-lato pl-5'>
            <p className='font-bold text-brand-black-100 text-[22px]/[150%]'>Who This Is For:</p>

            <p className='text-brand-gray text-[15px]/[24px]'>{forText}</p>
          </div>
        )}
      </div>

      <div className='mt-auto'>
        <Button
          variant='primary'
          className='w-full'
          href={link.href}
          trackingData={{
            cta_name: 'programs_choose_path_cta',
            cta_text: link.label,
            cta_location: 'choose_your_path',
          }}
        >
          {link.label}
        </Button>
      </div>
    </article>
  );
};

export default function ChooseYourPathSection({
  cohortLabel,
  pricesCents = {},
}: {
  cohortLabel?: string | null;
  pricesCents?: Record<string, number | null>;
}) {
  return (
    <section
      className='pt-0 pb-[122px] '
      style={{
        background: "url('https://firebasestorage.googleapis.com/v0/b/leelu-tech.firebasestorage.app/o/love.theleelumethod%2Fbg%2Fchoose_your_path_bg.png?alt=media') no-repeat center center / cover",
      }}
    >
      <div className=' container relative py-[80px] lg:py-[110px]'>
        <div className='relative flex justify-center'>
          <div
            className="
											absolute left-1/2 lg:top-[-210px] top-[-160px] -translate-x-1/2
											flex items-center justify-center overflow-hidden
											bg-[#EB4F68]
											before:absolute before:inset-0 before:bg-[url('/icons/noise.png')] before:opacity-15 before:mix-blend-overlay
											rounded-[300px]
											w-[107px] h-[148px]
											md:w-[107px] md:h-[148px]
											lg:w-[142px] lg:h-[195px]
											z-10
										"
          >
            <RotateOnView duration={17} amount={0.4} ease='linear' repeat={true}>
              <Image
                src='/leelu_logo.svg'
                alt=''
                width={88}
                height={88}
                className='w-[65px] h-[65px] md:w-[65px] md:h-[65px] lg:w-[88px] lg:h-[88px] filter invert-[100%] brightness-[100%]'
                quality={85}
              />
            </RotateOnView>
          </div>
        </div>

        <h2
          id='pricing'
          className='scroll-mt-[210px] lg:scroll-mt-[300px] text-center font-canela font-thin text-brand-deep text-[60px] mt-[30px] lg:mt-[60px] lg:text-[72px] leading-[110%]'
        >
          CHOOSE YOUR PATH
        </h2>

        <div
          id='pricing'
          className='scroll-mt-[64px] lg:scroll-mt-[80px] mt-[80px] mb-[60px] lg:mb-[130px] lg:mt-[178px] grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-6 items-stretch'
        >
          {CARDS.map((card) => (
            <Card key={card.id} {...card} />
          ))}
        </div>

        <div>
          <div className='mb-[80px]'>
            <h2 className='text-[60px]/[126%] lg:text-[80px] text-center font-canela font-thin mb-4'>
              <span className='text-brand-primary'>Relationship Protocol</span> Tiers{' '}
            </h2>
            <p className='font-lato text-[24px]/[150%] text-center'>
              Instant access. Next live group starts <span className='text-brand-primary'>{cohortLabel ?? 'January 13, 2027'}</span>
            </p>
          </div>

          <Flex>
            <div className='min-w-[180px] 4xl:min-w-[280px] hidden lg:flex lg:flex-col relative rounded-[32px] py-8'>
              <h3 className='text-[28px]/[126%] 4xl:text-[36px]/[126%] mb-[10px] max-w-[200px] font-canela font-thin text-brand-black min-h-[91px] flex items-center justify-start'>
                Feature
              </h3>

              <ul className='mt-8 flex flex-col gap-4 lg:gap-0 flex-1 pr-4 4xl:pr-8 font-lato text-[18px]/[120%] text-brand-gray'>
                {tiers_titles.map((title) => (
                  <li key={title} className='flex flex-col items-start justify-start lg:flex-row lg:items-center h-auto lg:h-[90px] 4xl:h-[90px]'>
                    <span className='font-lato font-normal text-[15px]/[150%] xl:text-[18px]/[150%] 4xl:text-[24px]/[150%] text-left'>
                      {title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='w-full grid grid-cols-1 gap-10 lg:gap-6 justify-center justify-items-stretch lg:grid-cols-3 lg:justify-items-center'>
              {tiers.map((tier) => (
                <div
                  key={tier.title}
                  className={`relative flex w-full flex-col rounded-[32px] bg-white px-6 py-8 lg:px-0 shadow-lg`}
                >
                  {tier.popular && (
                    <span className='absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#EB4F68] w-[154px] text-center py-1.5 text-[14px]/[26px] tracking-[10%] font-medium text-white'>
                      <span className="absolute inset-0 bg-[url('/icons/noise.png')] opacity-10"></span>
                      MOST POPULAR
                    </span>
                  )}

                  <h3 className='mx-0 text-[42px]/[126%] mb-[10px] max-w-[200px] lg:mx-auto font-canela font-thin lg:text-[36px] text-brand-black lg:text-center xs:text-left'>
                    {tier.title}
                  </h3>

                  <ul className='mt-8 flex flex-col gap-0 flex-1 px-0 lg:px-4 4xl:px-8 font-lato text-[18px]/[120%] text-brand-gray'>
                    {tier.features.map((feature, i) => {
                      const isExist = feature !== '-';

                      const title = tiers_titles[i];

                      return (
                        <li
                          key={i}
                          className={`flex flex-col lg:items-start lg:justify-center h-auto py-4 lg:py-0 lg:h-[90px] border-b border-[#C6ABB3] last:border-none ${!isExist ? 'lg:justify-center lg:items-center' : ''}`}
                        >
                          <h5 className='text-brand-gray text-[17px]/[22px] lg:hidden'>{title}</h5>
                          <span className={`font-lato font-semibold text-[18px]/[150%] lg:font-normal lg:text-[16px] xl:text-[18px] 4xl:text-[18px]`}>
                            {feature}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className='mt-10 text-left lg:text-center px-0 lg:px-4'>
                    <p className='font-canela lg:font-light mb-5 text-[48px]/[126%] lg:text-[32px] text-[#3C1212]'>
                      <LivePrice productId={tier.productId} fallbackCents={pricesCents[tier.productId]} />
                    </p>
                    <Button
                      className='w-full lg:max-w-[450px] px-0'
                      variant='dark'
                      href={tier.link.href}
                      trackingData={{
                        cta_name: 'programs_protocol_tier_cta',
                        cta_text: tier.link.label,
                        cta_location: 'relationship_protocol_tiers',
                      }}
                    >
                      {tier.link.label}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Flex>
        </div>
      </div>
    </section>
  );
}
