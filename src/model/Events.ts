
export type EventDetailsResponse = {
    EventId: string,
    Name: string,
    EventImageUrl: string,
    Description: string,
    EventType: string,
    PrimaryGoal: string,
    ExpectedOutcome: string,
    EventStartDate?: string,
    EventEndDate?: string,
    MaximumEventCapacity?: string,
    Duration?: string
    EventRegistrationId?: string,
    EventCheckInId?: string,
}

export type EventRegistrationResponse = {
    Success: boolean,
    Message: string,
    EventRegistrationId: string,
}

export type EventCheckRegistrationResponse = {
    Success: boolean,
    IsRegistered: boolean,
    Message: string,
}
