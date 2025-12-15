import Login from "./components/auth/login";
import { getSession, logOut } from "./actions/authAction";

export default async function Home() {

	const session = await getSession();

	if (session && session.user) {
		return (
			<div>
				Welcome {session.user.name}!
				<form action={logOut}>
					<button type="submit">Sign Out</button>
				</form>
			</div>
		);
	}

	return (
		<div>
			Hello world!!!
			<Login />
		</div>

	);
}
