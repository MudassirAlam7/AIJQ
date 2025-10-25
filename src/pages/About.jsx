import React from "react";
import img from "../assets/rashidbhai.jpg";

const About = () => {
  return (
    <section className="bg-white py-16 px-6 text-gray-800">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-red-600 mb-12">
          About The Organization
        </h1>

        {/* Organization Info */}
        <div className="space-y-5 mb-16">
          <h2 className="text-2xl font-semibold text-blue-800">
            All India Jamiatul Quresh (AIJQ)
          </h2>
          <p>
            During the freedom struggle, a time of uncertainty prevailed among
            Indian Muslims. To rebuild economic and social strength, visionary
            members of the Quresh community in Delhi and Meerut came together in
            1924 to form what would become a nationwide movement.
          </p>
          <p>
            Their efforts led to the first <strong>Grand National Conference</strong> of
            Jamiatul Quresh at Qasabpura, Delhi (1926–27), led by{" "}
            <strong>Bhaiya Rashiduddin Ahmad Saheb</strong>. It was here that{" "}
            <strong>All India Jamiatul Quresh (AIJQ)</strong> was officially
            founded, with him as its first President.
          </p>
          <p>
            His leadership inspired collective action for education,
            empowerment, and progress, supported by great figures like{" "}
            <em>
              Maulana Faiz Ahmed Saheb, Abdul Hameed Saheb Charbiwale, Abdul
              Rasheed Saheb, and Babu Shahabuddin Saheb
            </em>
            .
          </p>
        </div>

        {/* Founder Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16">
          <img
            src={img}
            alt="Alhaj Hafiz Bhaiya Rashiduddin Ahmed Saheb"
            className="rounded-xl w-full md:w-1/3 object-cover h-80 shadow-sm border"
          />
          <div className="md:w-2/3 space-y-4">
            <h2 className="text-2xl font-semibold text-blue-800">
              Founder: Alhaj Hafiz Bhaiya Rashiduddin Ahmed Saheb
            </h2>
            <p>
              Born in <strong>1888 (1304 Hijri)</strong> in Meerut, he was a
              visionary leader and social reformer. A Hafiz-e-Quran by age 11,
              he mastered Urdu, Persian, and English, and dedicated his life to
              uplifting the Quresh community.
            </p>
            <p>
              By <strong>1940</strong>, under his guidance, over{" "}
              <strong>3,700 schools</strong> had been established across India
              under the AIJQ banner. His legacy of education and empowerment
              continues to inspire.
            </p>
            <p>
              He passed away on <strong>August 25, 1952</strong>, remembered by
              leaders like <em>Dr. Rajendra Prasad, Pt. Nehru, and Maulana Azad</em>{" "}
              for his selfless service to the nation.
            </p>
          </div>
        </div>

        {/* Quote */}
        <div className="bg-blue-50 border-l-4 border-blue-800 p-6 rounded-lg mb-16">
          <p className="text-lg italic text-gray-700">
            “Education is the light that will guide our community from the
            darkness of poverty and ignorance to a future of dignity and
            prosperity.”
          </p>
          <p className="text-right text-blue-800 font-semibold mt-2">
            – Alhaj Hafiz Bhaiya Rashiduddin Ahmed Saheb
          </p>
        </div>

        {/* Constitution Highlights */}
        <div className="space-y-5 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800">
            Salient Features of AIJQ Constitution
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
            <li>
              The <span className="font-semibold">AIJQ Constitution</span> was framed in{" "}
              <span className="font-semibold">1955 at Mumbai</span>, under the supervision of{" "}
              <span className="font-semibold">Haji Akhtar Hussain Saheb</span>,{" "}
              <span className="font-semibold">Dr. Ishaq Ahmad Sajjad Sb</span> and{" "}
              <span className="font-semibold">Dr. Fazle Haque Kamil Qureshi Sb</span> (Ex-Presidents of AIJQ).
            </li>

            <li>
              Operates through five levels of functioning:
              <ol className="list-decimal pl-6 mt-2 space-y-1">
                <li>Central Core Committee of All India Jamiatul Quresh (AIJQ)</li>
                <li>Central Committee of AIJQ</li>
                <li>State Committees of AIJQ</li>
                <li>District / Local Level Committees of States</li>
                <li>All India Council</li>
              </ol>
              <p className="mt-2">
                A well-knit organization encompassing the entire Quresh community residing in even the remotest
                areas of India, as the Constitution represents and binds all members nationwide.
              </p>
            </li>

            <li>
              The <span className="font-semibold">Vice-President of each State</span> shall be the direct nominee of
              the President AIJQ, vested with special powers to coordinate, supervise, mediate, and communicate
              during disputes, grievances, emergencies, or urgent matters.
            </li>

            <li>
              The <span className="font-semibold">Urdu version</span> of the AIJQ Constitution shall be treated as the
              correct and authentic document in case of any differences or controversies between versions.
            </li>

            <li>
              The AIJQ Constitution is a <span className="font-semibold">non-profit social organization</span> that
              unites the entire Quresh community—from the grassroots to the top level—to work collectively, share
              experiences, and uplift those who are left behind.
            </li>

            <li>
              It stands for the <span className="font-semibold">all-round development</span> of the Quresh community,
              rooted in the principle of <span className="italic">“equality and live and let live.”</span>
            </li>

            <li>
              The AIJQ Constitution serves as a <span className="font-semibold">source of inspiration</span> to bring
              the Quresh community together on one unified platform.
            </li>

            <li>
              It plays a vital role in promoting the{" "}
              <span className="font-semibold">“Cooperative Movement and Collective Approach”</span> toward building a
              strong and stable Quresh community.
            </li>

            <li>
              Works actively to <span className="font-semibold">safeguard business interests</span> in industries and
              exports, introduce new entrepreneurs, and promote their economic welfare.
            </li>

            <li>
              Seeks to <span className="font-semibold">discourage outdated practices, customs, and traditions</span>,
              and encourages social reforms for the overall progress of the community.
            </li>

            <li>
              Strives for <span className="font-semibold">proper understanding and cooperation</span> among various
              community organizations, aiming to maintain a secular and inclusive approach.
            </li>

            <li>
              The AIJQ Constitution is <span className="font-semibold">democratic and progressive</span>, with its
              structure rooted in grassroots-level committees — from village (Panchayat), Tehsil, City/Town, and
              District levels to the State and All India Committees.
            </li>

            <li>
              Under the AIJQ Constitution, the <span className="font-semibold">All India Council</span> functions
              similar to a <span className="font-semibold">Parliament</span>, electing the President of AIJQ.
              Since it is formed at the grassroots level, representing one member from every locality across India,
              it ensures that every voice of the community is heard by the All India President.
            </li>
          </ul>
        </div>


        {/* Conferences Section */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800">
            AIJQ Conferences (1924 – 2020)
          </h2>

          <p className="text-gray-700">
            Since its inception, the <strong>All India Jamiatul Quresh (AIJQ)</strong> has hosted several
            grand conferences across India to unite, strengthen, and empower the Quresh community.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg border text-sm md:text-base leading-relaxed text-gray-700 space-y-4 max-h-[600px] overflow-y-auto">
            {/* 1920s */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">1920s</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>1926–27: First Grand All India Quresh Conference at Qasab Pura, Delhi, headed by Janab Bhaiya Rasheeduddin Sahib.</li>
                <li>1927: Second Conference at Moradabad (May 15–17). Third at Patna, Bihar, under Janab Kokab Sahib who worked to create awareness in Bihar and Bengal.</li>
                <li>1928 (Apr 8–9): Fourth Conference at Agra, under the Presidentship of Janab Bhaiya Rasheeduddin Sahib (till Aug 25, 1952).</li>
                <li>1928 (Nov): Fifth Conference at Kanpur, led by Bhaiya Rashiduddin Ahmad Sahib. Delegation sent to Punjab & Sarhad region.</li>
                <li>1929 (Apr 2): Extraordinary meeting at Delhi — AIJQ delegation met the Simon Commission to submit community grievances.</li>
                <li>1929 (Apr 29): Conference at Rajputana (Rajasthan) under Janab Abdul Ghaffar Sahib Ajmeri — attended by ~70,000 people.</li>
                <li>1929 (Jul–Aug): Delegation led by Janab Kokab Sahib and later Bhaiya Rashiduddin Ahmad Sahib visited Bihar, Bengal, and other regions.</li>
                <li>1929–30: AIJQ represented at All Muslim Party Conference, Allahabad by Bhaiya Rashiduddin Ahmad Sahib.</li>
              </ul>
            </div>

            {/* 1930s */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">1930s</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>1930 (Jan 15–16): Grand Meet at Delhi protesting against the British “Sharda Bill”.</li>
                <li>1931 (Feb): Conference at Moradabad with delegates from Nehtor and Bijnor.</li>
                <li>1933 (Feb 18–20): Grand meeting at Meerut headed by Bhaiya Rashiduddin Ahmad Sahib.</li>
                <li>1933 (Aug 27): Conference at Moradabad.</li>
                <li>1934 (Feb 14): Delegation met His Highness Sir Agha Khan at Delhi.</li>
                <li>1935 (Mar 8): Meeting at Bareilly, Uttar Pradesh.</li>
                <li>1937 (Apr): Conference at Suraj Garh, Jaipur.</li>
                <li>1937 (Oct 13–15): National meeting at Panipat focusing on education and simple living.</li>
              </ul>
            </div>

            {/* 1940s */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">1940s</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>1947 (Dec): Delegation met Maulana Abul Kalam Azad, India’s first Education Minister, at Hotel Claridges, New Delhi.</li>
                <li>1948 (Jan): Meeting at Kanpur confirming AIJQ’s resolution to join the Indian National Congress.</li>
                <li>1948 (Feb): Grand meeting at Lucknow.</li>
                <li>1948 (Apr): Quresh Youth Meet at Moradabad focusing on education.</li>
                <li>1949 (Nov): Bihar state committees formed.</li>
                <li>1950: Bihar Meet held; Bhaiyaji Rashiduddin Sahib unable to attend due to illness.</li>
              </ul>
            </div>

            {/* 1950s */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">1950s</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>1952: Founder President Bhaiyaji Rashiduddin Ahmad Sahib passed away (Aug 25, 1952).</li>
                <li>1954: Two convenors appointed — Janab Jameel Kalimi (Ahmedabad) & Janab Sirajuddin Qureshi Azad Sahib (Agra).</li>
                <li>1955 (Apr 16): Grand Conference at Bombay — AIJQ Constitution framed. Haji Akhtar Hassan Sahib elected President.</li>
                <li>1956: Jaipur Conference — Haider Bux Sahib (Agra) elected President.</li>
                <li>1957: Kanpur Conference — Seth Zakir Hassan Sahib elected President (served till Sept 6, 1970).</li>
              </ul>
            </div>

            {/* 1970s – 1990s */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">1970s – 1990s</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>1973: Conference at Ahmedabad — Barrister Abdul Sattar Sahib elected President; Dr. Fazle Haque Kamil Qureshi elected Secretary General.</li>
                <li>1976: Bombay Conference — Abdul Sattar Qureshi and Dr. Fazle Haque re-elected; amendments made in AIJQ Constitution.</li>
                <li>1983: Jaipur Conference — Dr. Fazle Haque Kamil Qureshi elected President.</li>
                <li>1990: Bangalore Conference — Dr. Fazle Haque re-elected President; passed away in 1993.</li>
                <li>1995: Nagpur Conference — Dr. Ishaq Ahmad Sajjad Sahib elected President.</li>
                <li>1996–1998: Conferences held in Delhi, Mumbai, and Hyderabad; amendments made to Constitution.</li>
              </ul>
            </div>

            {/* 2000s – 2020 */}
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">2000s – 2020</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>2002 (Oct 28–29): 69th Conference at Quresh Nagar, Delhi — Sirajuddin Qureshi Sahib elected President.</li>
                <li>2003–2006: Multiple meetings in Delhi, Hapur, Bhopal, and Ahmedabad under Sirajuddin Qureshi Sahib’s leadership.</li>
                <li>2007 (Oct 28): 75th Annual Meet at Shahi Idgah Maidan, Delhi — over 2000 delegates attended.</li>
                <li>2008–2010: Annual General Body Meetings (AGBM) held at IICC, New Delhi.</li>
                <li>2012–2014: 80th to 82nd AGBM held; Union Ministers like Nitin Gadkari and Shahnawaz Hussain attended as Guests of Honour.</li>
                <li>2016 (Apr 30): 83rd AGBM at Bhopal, MP.</li>
                <li>2017 (May 10): 84th AGBM at Bareilly Sharif, UP — over 2000 delegates attended.</li>
                <li>2018 (Jul 23): 85th AGBM at Ahmedabad, Gujarat — Sirajuddin Qureshi Sahib re-elected President for the fourth term.</li>
                <li>2019 (Apr 19): 86th AGBM at Hyderabad.</li>
                <li>2020 (Jan 5–6): 87th AGBM at Jaipur — doctors, engineers, and scholars of the Quresh community were honoured.</li>
              </ul>
            </div>

            <p className="text-blue-800 font-medium pt-2">
              Over the decades, AIJQ has remained a pillar of unity, awareness, and reform — continuing to
              inspire generations of the Quresh community across India.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
