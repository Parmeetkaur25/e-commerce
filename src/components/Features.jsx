function Features() {

  const featuresData = [
    {
      title: "Free Shipping",
      desc: "On orders above ₹999",
      icon: "🚚",
    },

    {
      title: "Secure Payment",
      desc: "100% safe payment",
      icon: "🔒",
    },

    {
      title: "Easy Returns",
      desc: "7 days return policy",
      icon: "🔄",
    },

    {
      title: "24/7 Support",
      desc: "Dedicated support",
      icon: "🎧",
    },
  ];

  return (
    <section className="features">

      {
        featuresData.map((item, index) => (
          <div className="feature-card" key={index}>

            <h1>{item.icon}</h1>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </div>
        ))
      }

    </section>
  );
}

export default Features;