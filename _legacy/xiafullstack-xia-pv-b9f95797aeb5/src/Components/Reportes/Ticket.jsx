import React from 'react';

import TicketBody from "./TicketBody"

export class Ticket extends React.PureComponent {

    render() {
    
      return (
      <div style={{marginLeft:2, marginRight: 2, alignItems:"center"}}>
          <TicketBody /> 
       </div>);
    }
  }

export default Ticket