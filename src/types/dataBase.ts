interface IBase {
  name: string
  slug: string
  image: string
  id: number
  experiences: IExperiences[]
}

export interface IExperiences extends Omit<IBase, 'id' | 'experiences'> {
  description: string
}

export interface IData {
  name: string
  slug: string
  image: string
  id: number
  description: string
  experiences: IExperiences[]
}

export interface IDestinations {
  destinations: IData[]
}
