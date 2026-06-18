"use client";

import { useState } from "react";

const services = [
  {
    title: "Business websites",
    body: "We start by clarifying the visitor journey, core offer, and trust signals your business needs to communicate. From there, we shape the page structure, write interface-ready content, design the key screens, and build a fast responsive site that is easy to maintain."
  },
  {
    title: "Booking and reservation flows",
    body: "We map how a customer moves from interest to confirmed booking, then remove the points where they usually pause or drop off. The final flow can include service selection, intake questions, calendar handoff, reminders, and clean admin visibility."
  },
  {
    title: "Order workflow systems",
    body: "We look at how orders currently arrive, get reviewed, move through production, and reach completion. Then we build the screens, statuses, notifications, and internal tools that make each handoff clearer for both your team and your customers."
  },
  {
    title: "Customer dashboards",
    body: "We define what customers need to see after they sign in, from account details and project status to files, payments, or support history. The dashboard is then built around repeat use, clear next steps, and fewer manual update requests."
  },
  {
    title: "Internal automation",
    body: "We audit the manual steps your team repeats, identify what can be safely automated, and build focused tools around the highest-value workflow. That can mean intake routing, admin dashboards, email triggers, spreadsheet replacement, or approval flows."
  },
  {
    title: "Existing tool integrations",
    body: "We connect the tools you already rely on so information moves with less copying, checking, and follow-up. We plan the data flow first, then build integrations that respect your current process instead of forcing your team into a new one overnight."
  }
];

export function ServicesAccordion() {
  const [expandedService, setExpandedService] = useState("");

  return (
    <div className="services-accordion" aria-label="JHB services">
      {services.map((service) => {
        const isExpanded = expandedService === service.title;

        return (
          <article
            className="service-accordion-card"
            data-state={isExpanded ? "expanded" : "collapsed"}
            key={service.title}
          >
            <button
              aria-controls={`service-panel-${service.title
                .toLowerCase()
                .replaceAll(" ", "-")}`}
              aria-expanded={isExpanded}
              className="focus-ring service-accordion-trigger"
              onClick={() =>
                setExpandedService(isExpanded ? "" : service.title)
              }
              type="button"
            >
              <span>{service.title}</span>
              <span className="service-accordion-icon" aria-hidden="true" />
            </button>
            <div
              className="service-accordion-panel"
              id={`service-panel-${service.title
                .toLowerCase()
                .replaceAll(" ", "-")}`}
            >
              <p>{service.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
