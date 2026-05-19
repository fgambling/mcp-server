import { customers, projects, properties } from "./mock-data.js";

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export function findCustomer(customerName: string) {
  const target = normalize(customerName);
  return customers.find((customer) => normalize(customer.name) === target);
}

export function getCustomerProperties(customerName: string) {
  const customer = findCustomer(customerName);

  if (!customer) {
    return {
      customerName,
      propertyCount: 0,
      properties: [],
      error: `No mock customer found for "${customerName}".`
    };
  }

  const linkedProperties = properties
    .filter((property) => property.customerId === customer.id)
    .map((property) => ({
      id: property.id,
      address: property.address,
      type: property.type,
      activeProjects: property.activeProjectIds
        .map((projectId) => projects.find((project) => project.id === projectId))
        .filter((project) => Boolean(project))
        .map((project) => ({
          id: project!.id,
          title: project!.title,
          status: project!.status,
          trade: project!.trade,
          tradesperson: project!.tradesperson,
          nextAppointment: project!.nextAppointment
        }))
    }));

  return {
    customerId: customer.id,
    customerName: customer.name,
    propertyCount: linkedProperties.length,
    properties: linkedProperties
  };
}

export function countCustomerProperties(customerName: string) {
  const result = getCustomerProperties(customerName);

  return {
    customerName: result.customerName,
    propertyCount: result.propertyCount
  };
}

export function getProjectStatus(projectId: string) {
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return {
      projectId,
      error: `No mock project found for "${projectId}".`
    };
  }

  const property = properties.find((item) => item.id === project.propertyId);
  const customer = property ? customers.find((item) => item.id === property.customerId) : undefined;

  return {
    projectId: project.id,
    title: project.title,
    status: project.status,
    trade: project.trade,
    tradesperson: project.tradesperson,
    nextAppointment: project.nextAppointment,
    checklist: project.checklist,
    property: property
      ? {
          id: property.id,
          address: property.address,
          type: property.type
        }
      : null,
    customer: customer
      ? {
          id: customer.id,
          name: customer.name
        }
      : null
  };
}

export function getTodayAppointments(customerName: string, date = "2026-05-18") {
  const customerProperties = getCustomerProperties(customerName);
  const propertyIds = new Set(customerProperties.properties.map((property) => property.id));

  const appointments = projects
    .filter((project) => propertyIds.has(project.propertyId))
    .filter((project) => project.nextAppointment?.startsWith(date))
    .map((project) => {
      const property = properties.find((item) => item.id === project.propertyId);

      return {
        projectId: project.id,
        title: project.title,
        status: project.status,
        tradesperson: project.tradesperson,
        appointment: project.nextAppointment,
        propertyAddress: property?.address ?? null
      };
    });

  return {
    customerName,
    date,
    appointmentCount: appointments.length,
    appointments
  };
}
