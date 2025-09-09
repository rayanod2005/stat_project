import React from "react";

class Welcome extends React.Component {

  state = {

    name: "Rayan",
    bio: "A Flim maker from Algeria",
    imgsrc: "./Photo.jpeg",
    profession: "Film maker",

  };


 const hide = () => {}
    

    

  render() {
    return (
      <div>
        <p>Name: {this.state.name}</p>
        <p>Bio: {this.state.bio}</p>
        <img src={this.state.imgsrc}/>
        <p>Profession: {this.state.profession}</p>
        <button onClick={hide}>Clik Me</button>
      </div>




    )

  }
}

export default Welcome;
