export interface AppointmentJson {
  id: string;
  serviceId: string;
  serviceType: string;
  notes: string;
}

export class Appointment {
  id: string;
  serviceId: string;
  serviceType: string;
  notes: string;

  constructor(
    id: string,
    serviceId: string,
    serviceType: string,
    notes: string
  ) {
    this.id = id;
    this.serviceId = serviceId;
    this.serviceType = serviceType;
    this.notes = notes;
  }

  static fromJson(json: AppointmentJson): Appointment {
    return new Appointment(
      json.id,
      json.serviceId,
      json.serviceType,
      json.notes
    );
  }
}
