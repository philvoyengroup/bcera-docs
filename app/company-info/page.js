import DocsShell from "@/components/layout/DocsShell";
import "../docs-inner.css";

export default function CompanyInfoPage() {
  return (
    <DocsShell>
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "100px 24px", lineHeight: 1.8 }} className="documention-content">
        <h1>Company Information</h1>
        <p><strong>BC ERA</strong></p>

        <h2>About Us</h2>
        <p>
          BC ERA is an innovative startup based in the Philippines, dedicated to redefining the future
          of online shopping by integrating cutting-edge blockchain technology. Our mission is to bridge
          traditional e-commerce and the blockchain space, creating seamless, secure, and efficient
          shopping experiences for users worldwide.
        </p>

        <h2>Our Journey</h2>
        <p>
          We started as a passionate team of e-commerce developers, building impactful online shops
          tailored to modern consumer needs. Inspired by the success of strong digital commerce models,
          we set out to enhance the online shopping experience with our unique project, Cryptocart.
        </p>
        <p>
          By leveraging blockchain technology, Cryptocart aims to revolutionize the way people interact
          with online shops, ensuring trust and transparency in every transaction.
        </p>

        <h2>Our Vision</h2>
        <p>
          At BC ERA, we envision a future where blockchain-powered e-commerce becomes the global
          standard. We are committed to empowering businesses and consumers with innovative solutions
          that emphasize security, decentralization, and adaptability.
        </p>

        <h2>Our Projects</h2>

        <h3>Cryptocart</h3>
        <p>
          Cryptocart is our flagship project — a blockchain-powered online shopping platform. It combines
          the best practices of traditional e-commerce with the advanced capabilities of blockchain
          technology to offer:
        </p>
        <ul>
          <li><strong>Flexible Payment Options:</strong> Traditional and cryptocurrency payments.</li>
          <li><strong>Enhanced Security:</strong> Blockchain ensures transparency and trust in every purchase.</li>
          <li><strong>Accessibility:</strong> A user-friendly platform designed for everyone, from blockchain enthusiasts to traditional shoppers.</li>
        </ul>

        <h3>CC Token</h3>
        <p>
          To complement Cryptocart, we are introducing our native crypto token, CC Token. This token
          serves as a multifunctional tool within the Cryptocart ecosystem, offering:
        </p>
        <ul>
          <li><strong>Reward Mechanisms:</strong> Earn tokens through purchases and referrals.</li>
          <li><strong>Seamless Transactions:</strong> Use CC Token for discounts and faster payments.</li>
          <li><strong>Community Engagement:</strong> Token holders will have voting rights on future platform developments.</li>
        </ul>

        <h2>Why Choose BC ERA?</h2>
        <ul>
          <li><strong>Blockchain Expertise:</strong> We are at the forefront of blockchain adoption in the e-commerce space.</li>
          <li><strong>Customer-Centric Approach:</strong> Our solutions are designed to prioritize customer experience and satisfaction.</li>
          <li><strong>Transparency:</strong> We believe in openness and accountability in all our operations.</li>
          <li><strong>Innovation:</strong> We continuously push the boundaries of technology to deliver exceptional results.</li>
        </ul>

        <h2>Our Future Goals</h2>
        <p>
          BC ERA is not just a company — it’s a movement. We aim to:
        </p>
        <ul>
          <li>Expand Cryptocart to a global audience.</li>
          <li>Collaborate with merchants to integrate blockchain-powered solutions into their e-commerce models.</li>
          <li>Foster a robust community around CC Token to drive its value and utility.</li>
        </ul>

        <p>
          By leading the way in blockchain-powered e-commerce, BC ERA is set to make waves in the online
          shopping industry. With Cryptocart and CC Token as our flagship achievements, we are building a
          future where shopping is not only easier but also smarter and more secure.
        </p>

        <h2>Contact</h2>
        <p>
          Want to know more? Get in touch with us at <strong>support.cco@bcera.com</strong> and become
          part of the BC ERA movement today.
        </p>
      </main>
    </DocsShell>
  );
}