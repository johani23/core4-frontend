import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { getCampaign, joinCampaign } from "@/lib/campaignApi";
import LiveJoins from "@/components/campaign/LiveJoins";

export default function CampaignPage() {

  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const ref = searchParams.get("ref");

  const [campaign,setCampaign] = useState(null);

  const [email,setEmail] = useState("");
  const [firstName,setFirstName] = useState("");
  const [city,setCity] = useState("");

  const [joined,setJoined] = useState(null);

  useEffect(()=>{
    loadCampaign();
  },[id]);

  async function loadCampaign(){

    const data = await getCampaign(id);
    setCampaign(data);

  }

  async function handleJoin(){

    const data = await joinCampaign(
      id,
      {
        email:email,
        first_name:firstName,
        city:city,
        referral_source:ref
      }
    );

    setJoined(data);

  }

  if(!campaign){
    return <div>Loading campaign...</div>;
  }

  const finalTarget =
    campaign.price_ladder[campaign.price_ladder.length-1].required_commitments;

  const progress =
    (campaign.market.buyers_joined / finalTarget) * 100;

  return(

    <div style={{maxWidth:700,margin:"auto"}}>

      <h2>{campaign.campaign.title}</h2>

      <p>Retail price ${campaign.campaign.base_price}</p>

      <p>Current price ${campaign.market.current_price}</p>

      <p>Next unlock at {campaign.market.next_unlock} buyers</p>

      <h4>
        Buyers Joined {campaign.market.buyers_joined} / {finalTarget}
      </h4>

      {/* Progress Bar */}
      <div
        style={{
          width:"100%",
          height:"12px",
          background:"#eee",
          marginBottom:"20px"
        }}
      >
        <div
          style={{
            width:`${progress}%`,
            height:"12px",
            background:"#00c853"
          }}
        />
      </div>

      <h3>Price Unlock Ladder</h3>

      {campaign.price_ladder.map((b)=>{

        const price =
          campaign.campaign.base_price * (1 - b.discount_percent/100);

        return(

          <div key={b.id}>

            {b.required_commitments} buyers → ${price.toFixed(0)}

          </div>

        );

      })}

      {/* Join Form */}
      {!joined && (

        <div style={{marginTop:20}}>

          <input
            placeholder="Email"
            onChange={e=>setEmail(e.target.value)}
          />

          <br/>

          <input
            placeholder="First name"
            onChange={e=>setFirstName(e.target.value)}
          />

          <br/>

          <input
            placeholder="City"
            onChange={e=>setCity(e.target.value)}
          />

          <br/><br/>

          <button onClick={handleJoin}>
            JOIN CAMPAIGN
          </button>

        </div>

      )}

      {joined && (

        <div>

          <h3>You joined the campaign</h3>

          <p>
            {joined.buyers_joined} buyers joined so far
          </p>

        </div>

      )}

      {/* Live Buyers Feed */}
      <LiveJoins campaignId={id} />

    </div>

  );

}