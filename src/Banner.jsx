import banner from "./assets/banner.svg";

function Banner() {
  return (
    <section className="banner">
      <div className="banner-center">
        <div className="banner-title">
          <h1 className="title">PROJEKT CMS</h1>
          <p>
            Super 8 normcore marxism black trumpet girl dinner. Raw denim y2k
            next level praxis mid-century mustache, crochet cliche banjo
            williamsburg sohla el-waylly oyster hour activated charcoal kogi.
            Swag feeld austin danish modern franzen hammock echo park banjo
            hipster runoff vagus nerve. The bear DSA babitz paris review green
            juice leggings. Tinned fish kinfolk heirloom pickled robert walser
            normcore.
          </p>
        </div>
        <div className="img-container">
          <img src={banner} alt="Woman holding a desktop" className="img" />
        </div>
      </div>
    </section>
  );
}

export default Banner;
